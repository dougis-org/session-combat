import React from "react";
import { render, screen, waitFor, act, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ChapterGuide } from "@/lib/components/ChapterGuide/ChapterGuide";
import { GuideSectionBlock } from "@/lib/components/ChapterGuide/GuideSectionBlock";
import GuidePage from "@/app/campaigns/[id]/guide/page";
import type { Campaign, CampaignGuideChapter } from "@/lib/types";

const mockReplace = jest.fn();
let mockParams: { id: string } = { id: "camp-1" };

jest.mock("next/navigation", () => ({
  useRouter: () => ({ replace: mockReplace }),
  useParams: () => mockParams,
}));

jest.mock("@/lib/components/ProtectedRoute", () => ({
  ProtectedRoute: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

let mockDMState = { isDM: true, loading: false, error: null as Error | null };
jest.mock("@/lib/hooks/useIsDM", () => ({
  useIsDM: () => mockDMState,
}));

const CAMPAIGN_ID = "camp-1";

const SAMPLE_CAMPAIGN: Campaign = {
  id: CAMPAIGN_ID,
  userId: "u-dm",
  name: "Mist Valley",
  moduleName: "Synthetic Module",
  chapters: [
    {
      id: "ch-2",
      title: "The Watchtower",
      order: 1,
      levelRange: "2-3",
      location: "Northern Ridge",
      description: "A ruined stone tower overlooks the pass.",
    },
    {
      id: "ch-1",
      title: "Road to the Inn",
      order: 0,
      levelRange: "1-2",
      location: "Old Trade Road",
      description: "Travelers gather as dusk falls.",
    },
    {
      id: "ch-3",
      title: "Quiet Epilogue",
      order: 2,
      description: "No guide sections authored here.",
    },
  ],
  currentChapterId: "ch-2",
  partyIds: [],
  status: "active",
  notes: "",
  createdAt: new Date("2026-01-01"),
  updatedAt: new Date("2026-01-01"),
};

const SAMPLE_GUIDE_CHAPTERS: CampaignGuideChapter[] = [
  {
    chapterId: "ch-1",
    sections: [
      {
        id: "sec-1",
        kind: "read-aloud",
        title: "At the Crossroads",
        text: "Rain taps against the lantern.\n\nA hooded rider approaches.",
      },
      {
        id: "sec-2",
        kind: "dm-notes",
        title: "Secret Motive",
        text: "The rider works for the local guild.",
      },
      {
        id: "sec-3",
        kind: "handout",
        title: "Crumpled Note",
        text: "Bring the key before midnight.",
      },
    ],
  },
  {
    chapterId: "ch-2",
    sections: [
      {
        id: "sec-4",
        kind: "read-aloud",
        title: "Tower Approach",
        text: "Wind whistles through broken shutters.",
      },
    ],
  },
];

type RouteHandler = () => Promise<{ ok: boolean; status: number; json: () => Promise<unknown> }>;

const jsonResponse = (body: unknown, status = 200) =>
  Promise.resolve({ ok: status >= 200 && status < 300, status, json: async () => body });

function mockApiFetch(overrides: Record<string, RouteHandler> = {}) {
  const routes = new Map<string, RouteHandler>(
    Object.entries({
      [`GET /api/campaigns/${CAMPAIGN_ID}`]: () => jsonResponse(SAMPLE_CAMPAIGN),
      [`PATCH /api/campaigns/${CAMPAIGN_ID}`]: () => jsonResponse(SAMPLE_CAMPAIGN),
      [`GET /api/campaigns/${CAMPAIGN_ID}/guide`]: () =>
        jsonResponse({ chapters: SAMPLE_GUIDE_CHAPTERS }),
      [`POST /api/campaigns/${CAMPAIGN_ID}/messages`]: () =>
        jsonResponse({ id: "msg-1", kind: "scene", text: "ok" }, 201),
      ...overrides,
    }),
  );
  const fetchMock = jest.fn((url: string, init?: RequestInit) => {
    const handler = routes.get(`${init?.method ?? "GET"} ${url}`)!;
    return handler();
  });
  global.fetch = fetchMock as unknown as typeof fetch;
  return fetchMock;
}

let originalFetch: typeof global.fetch;

beforeEach(() => {
  originalFetch = global.fetch;
  jest.clearAllMocks();
  mockParams = { id: CAMPAIGN_ID };
  mockDMState = { isDM: true, loading: false, error: null };
});

afterEach(() => {
  global.fetch = originalFetch;
  jest.useRealTimers();
});

describe("ChapterGuide", () => {
  it("T5.4 & T5.7: opens on currentChapterId and displays title, levelRange, location, and description", async () => {
    mockApiFetch();
    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);

    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "The Watchtower" })).toBeInTheDocument(),
    );
    expect(screen.getByText(/2-3/)).toBeInTheDocument();
    expect(screen.getByText(/Northern Ridge/)).toBeInTheDocument();
    expect(screen.getByText("A ruined stone tower overlooks the pass.")).toBeInTheDocument();
    expect(screen.getByText("Current chapter")).toBeInTheDocument();
  });

  it("T5.5: falls back to the first chapter (by order) when currentChapterId is missing or unknown", async () => {
    mockApiFetch({
      [`GET /api/campaigns/${CAMPAIGN_ID}`]: () =>
        jsonResponse({ ...SAMPLE_CAMPAIGN, currentChapterId: "unknown-id" }),
    });
    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);

    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "Road to the Inn" })).toBeInTheDocument(),
    );
  });

  it("T5.6: navigates all chapters with Previous/Next (disabled at bounds) and Chapter select", async () => {
    mockApiFetch();
    const user = userEvent.setup();
    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);

    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "The Watchtower" })).toBeInTheDocument(),
    );

    const prevBtn = screen.getByRole("button", { name: "Previous chapter" });
    const nextBtn = screen.getByRole("button", { name: "Next chapter" });
    const select = screen.getByLabelText("Chapter");

    await user.click(prevBtn);
    expect(screen.getByRole("heading", { name: "Road to the Inn" })).toBeInTheDocument();
    expect(prevBtn).toBeDisabled();

    await user.click(nextBtn);
    expect(screen.getByRole("heading", { name: "The Watchtower" })).toBeInTheDocument();

    await user.selectOptions(select, "ch-3");
    expect(screen.getByRole("heading", { name: "Quiet Epilogue" })).toBeInTheDocument();
    expect(nextBtn).toBeDisabled();
  });

  it("T5.8: shows Current chapter badge on active chapter and PATCHes on Make current chapter click", async () => {
    const fetchMock = mockApiFetch();
    const user = userEvent.setup();
    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);

    await waitFor(() => expect(screen.getByText("Current chapter")).toBeInTheDocument());

    await user.click(screen.getByRole("button", { name: "Previous chapter" }));
    await user.click(screen.getByRole("button", { name: "Make current chapter" }));

    await waitFor(() => expect(screen.getByText("Current chapter")).toBeInTheDocument());
    expect(fetchMock).toHaveBeenCalledWith(`/api/campaigns/${CAMPAIGN_ID}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentChapterId: "ch-1" }),
    });
  });

  it("shows alert when Make current chapter PATCH fails or rejects", async () => {
    mockApiFetch({
      [`PATCH /api/campaigns/${CAMPAIGN_ID}`]: () =>
        jsonResponse({ error: "Could not update chapter" }, 500),
    });
    const user = userEvent.setup();
    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);

    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "The Watchtower" })).toBeInTheDocument(),
    );
    await user.click(screen.getByRole("button", { name: "Previous chapter" }));
    await user.click(screen.getByRole("button", { name: "Make current chapter" }));

    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent("Could not update chapter"),
    );

    global.fetch = jest.fn(() => Promise.reject(new Error("network down"))) as unknown as typeof fetch;
    await user.click(screen.getByRole("button", { name: "Make current chapter" }));
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent("Failed to update current chapter."),
    );
  });

  it("T5.9 & T5.10: renders read-aloud, handout, and dm-notes with data-testid, data-kind, whitespace-pre-wrap, and appropriate buttons", async () => {
    mockApiFetch({
      [`GET /api/campaigns/${CAMPAIGN_ID}`]: () =>
        jsonResponse({ ...SAMPLE_CAMPAIGN, currentChapterId: "ch-1" }),
    });
    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);

    await waitFor(() => expect(screen.getAllByTestId("guide-section")).toHaveLength(3));

    const blocks = screen.getAllByTestId("guide-section");
    expect(blocks[0]).toHaveAttribute("data-kind", "read-aloud");
    expect(blocks[1]).toHaveAttribute("data-kind", "dm-notes");
    expect(blocks[2]).toHaveAttribute("data-kind", "handout");

    expect(screen.getAllByRole("button", { name: "Push to players" })).toHaveLength(2);
    expect(blocks[1]).toHaveTextContent("DM only");
    expect(blocks[1].querySelector("button")).toBeNull();
    expect(screen.getByText(/Rain taps against the lantern\./)).toHaveClass("whitespace-pre-wrap");
  });

  it("T5.11: renders chapter header and empty-state note when chapter has no sections or guide is empty", async () => {
    mockApiFetch({
      [`GET /api/campaigns/${CAMPAIGN_ID}`]: () =>
        jsonResponse({ ...SAMPLE_CAMPAIGN, currentChapterId: "ch-3" }),
      [`GET /api/campaigns/${CAMPAIGN_ID}/guide`]: () => jsonResponse({ chapters: [] }),
    });
    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);

    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "Quiet Epilogue" })).toBeInTheDocument(),
    );
    expect(screen.getByText("No guide sections authored here.")).toBeInTheDocument();
    expect(screen.getByText(/no guide content is available for this chapter/i)).toBeInTheDocument();
  });

  it("shows Guide not available when campaign has no chapters", async () => {
    mockApiFetch({
      [`GET /api/campaigns/${CAMPAIGN_ID}`]: () =>
        jsonResponse({ ...SAMPLE_CAMPAIGN, chapters: [], currentChapterId: undefined }),
      [`GET /api/campaigns/${CAMPAIGN_ID}/guide`]: () => jsonResponse({ chapters: [] }),
    });
    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);

    await waitFor(() => expect(screen.getByText("Guide not available.")).toBeInTheDocument());
  });

  it("T5.12: clicking Push to players on read-aloud and handout posts group scene messages", async () => {
    const fetchMock = mockApiFetch({
      [`GET /api/campaigns/${CAMPAIGN_ID}`]: () =>
        jsonResponse({ ...SAMPLE_CAMPAIGN, currentChapterId: "ch-1" }),
    });
    const user = userEvent.setup();
    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);

    await waitFor(() =>
      expect(screen.getAllByRole("button", { name: "Push to players" })).toHaveLength(2),
    );

    const [readAloudBtn, handoutBtn] = screen.getAllByRole("button", { name: "Push to players" });
    await user.click(readAloudBtn);
    await user.click(handoutBtn);

    const messageCalls = fetchMock.mock.calls.filter(([url]) =>
      (url as string).endsWith(`/api/campaigns/${CAMPAIGN_ID}/messages`),
    );
    expect(messageCalls).toHaveLength(2);
    expect(JSON.parse(messageCalls[0][1]!.body as string)).toEqual({
      kind: "scene",
      text: "Rain taps against the lantern.\n\nA hooded rider approaches.",
      visibility: { scope: "group" },
    });
    expect(JSON.parse(messageCalls[1][1]!.body as string)).toEqual({
      kind: "scene",
      text: "Bring the key before midnight.",
      visibility: { scope: "group" },
    });
  });

  it("T5.16: redirects to /campaigns/[id] without rendering guide sections when guide returns 404", async () => {
    mockApiFetch({
      [`GET /api/campaigns/${CAMPAIGN_ID}/guide`]: () =>
        jsonResponse({ error: "Campaign not found" }, 404),
    });
    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);

    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith(`/campaigns/${CAMPAIGN_ID}`));
    expect(screen.queryByTestId("guide-section")).not.toBeInTheDocument();
  });

  it("redirects confirmed non-DM visitors immediately without fetching guide", async () => {
    mockDMState = { isDM: false, loading: false, error: null };
    const fetchMock = mockApiFetch();
    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);

    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith(`/campaigns/${CAMPAIGN_ID}`));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("shows error with Retry instead of redirecting when useIsDM lookup fails", async () => {
    mockDMState = { isDM: false, loading: false, error: new Error("Network error: 500") };
    mockApiFetch();
    const user = userEvent.setup();
    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);

    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(/failed to verify permissions/i),
    );
    expect(mockReplace).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Retry" }));
    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "The Watchtower" })).toBeInTheDocument(),
    );
  });

  it("waits without fetching while dmLoading is true", () => {
    mockDMState = { isDM: false, loading: true, error: null };
    const fetchMock = mockApiFetch();
    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);

    expect(fetchMock).not.toHaveBeenCalled();
    expect(mockReplace).not.toHaveBeenCalled();
    expect(screen.getByText(/Loading chapter guide/i)).toBeInTheDocument();
  });

  it("shows error alert on non-404 fetch failure and network rejection", async () => {
    mockApiFetch({
      [`GET /api/campaigns/${CAMPAIGN_ID}/guide`]: () => jsonResponse({ error: "err" }, 500),
    });
    const { unmount } = render(<ChapterGuide campaignId={CAMPAIGN_ID} />);

    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent("Failed to load chapter guide."),
    );
    unmount();

    global.fetch = jest.fn(() => Promise.reject(new Error("offline"))) as unknown as typeof fetch;
    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent("Failed to load chapter guide."),
    );
  });

  it("GuidePage renders ChapterGuide with route param id", async () => {
    mockApiFetch();
    render(<GuidePage />);

    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "The Watchtower" })).toBeInTheDocument(),
    );
  });
});

describe("GuideSectionBlock push state machine", () => {
  it("T5.13: transitions Push to players -> Sending… (disabled) -> Sent ✓ (disabled cooldown) -> Resend (enabled) and supports resending", async () => {
    jest.useFakeTimers();
    let resolvePost!: (v: unknown) => void;
    const fetchMock = mockApiFetch({
      [`POST /api/campaigns/${CAMPAIGN_ID}/messages`]: () =>
        new Promise((resolve) => {
          resolvePost = resolve as (v: unknown) => void;
        }),
    });

    render(
      <GuideSectionBlock
        campaignId={CAMPAIGN_ID}
        section={{ id: "sec-1", kind: "read-aloud", title: "Hall", text: "Echoes ring out." }}
        resendCooldownMs={2000}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Push to players" }));
    expect(screen.getByRole("button", { name: "Sending…" })).toBeDisabled();

    await act(async () => {
      resolvePost({ ok: true, status: 201, json: async () => ({ id: "msg-1" }) });
    });
    expect(screen.getByRole("button", { name: "Sent ✓" })).toBeDisabled();

    act(() => { jest.advanceTimersByTime(1999); });
    expect(screen.getByRole("button", { name: "Sent ✓" })).toBeDisabled();

    act(() => { jest.advanceTimersByTime(1); });
    const resendBtn = screen.getByRole("button", { name: "Resend" });
    expect(resendBtn).toBeEnabled();

    fireEvent.click(resendBtn);
    expect(screen.getByRole("button", { name: "Sending…" })).toBeDisabled();
    await act(async () => {
      resolvePost({ ok: true, status: 201, json: async () => ({ id: "msg-2" }) });
    });

    expect(screen.getByRole("button", { name: "Sent ✓" })).toBeDisabled();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("T5.14: shows role=alert error message and working Retry button on failure", async () => {
    mockApiFetch({
      [`POST /api/campaigns/${CAMPAIGN_ID}/messages`]: () =>
        jsonResponse({ error: "Chat unavailable" }, 500),
    });
    const user = userEvent.setup();

    render(
      <GuideSectionBlock
        campaignId={CAMPAIGN_ID}
        section={{ id: "sec-2", kind: "handout", text: "Map fragment" }}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Push to players" }));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Chat unavailable"));

    mockApiFetch();
    await user.click(screen.getByRole("button", { name: "Retry" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Sent ✓" })).toBeDisabled());
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("shows fallback error and Retry when fetch rejects unexpectedly", async () => {
    global.fetch = jest.fn(() => Promise.reject(new Error("network down"))) as unknown as typeof fetch;
    const user = userEvent.setup();

    render(
      <GuideSectionBlock
        campaignId={CAMPAIGN_ID}
        section={{ id: "sec-3", kind: "read-aloud", text: "Thunder rolls." }}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Push to players" }));
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent("Failed to post scene. Please try again."),
    );
    expect(screen.getByRole("button", { name: "Retry" })).toBeEnabled();
  });

  it("T5.15: unmounting during resend cooldown clears timeout cleanly with no console errors", async () => {
    jest.useFakeTimers();
    const errorSpy = jest.spyOn(console, "error").mockImplementation();
    mockApiFetch();

    const { unmount } = render(
      <GuideSectionBlock
        campaignId={CAMPAIGN_ID}
        section={{ id: "sec-4", kind: "read-aloud", text: "Soft footsteps." }}
        resendCooldownMs={2000}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Push to players" }));
    await act(async () => { await Promise.resolve(); });

    expect(screen.getByRole("button", { name: "Sent ✓" })).toBeDisabled();
    unmount();

    act(() => { jest.advanceTimersByTime(5000); });
    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it("renders optional section imageUrl with link and graceful error fallback", () => {
    render(
      <GuideSectionBlock
        campaignId={CAMPAIGN_ID}
        section={{
          id: "sec-map",
          kind: "dm-notes",
          title: "Dolindar Tomb Map",
          text: "Lower vault layout.",
          imageUrl: "/maps/local/veor/ch01-dolindar.webp",
        }}
      />,
    );

    const img = screen.getByRole("img", { name: "Dolindar Tomb Map" });
    expect(img).toHaveAttribute("src", "/maps/local/veor/ch01-dolindar.webp");
    expect(img.closest("a")).toHaveAttribute("href", "/maps/local/veor/ch01-dolindar.webp");

    fireEvent.error(img);
    expect(screen.getByText(/Map image unavailable: \/maps\/local\/veor\/ch01-dolindar\.webp/)).toBeInTheDocument();
  });

  it("renders ASCII art map sections in a monospace pre block", () => {
    render(
      <GuideSectionBlock
        campaignId={CAMPAIGN_ID}
        section={{
          id: "veor-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Dolindar Tomb",
          text: "+-------+\n| B1    |\n+-------+",
        }}
      />,
    );

    const pre = screen.getByTestId("guide-ascii-map");
    expect(pre.tagName).toBe("PRE");
    expect(pre).toHaveClass("font-mono");
    expect(pre).toHaveTextContent("+-------+");
  });

  it("pushes map section with attachmentId and aborts with Retry if image fetch/upload fails", async () => {
    const user = userEvent.setup();
    const fetchMock = jest.fn(async (input: RequestInfo | URL, _init?: RequestInit) => {
      const url = String(input);
      if (url.endsWith("/messages")) {
        return jsonResponse({ id: "msg-map-1" }, 201);
      }
      return jsonResponse({ error: "not found" }, 404);
    });
    global.fetch = fetchMock as unknown as typeof fetch;

    const { rerender } = render(
      <GuideSectionBlock
        campaignId={CAMPAIGN_ID}
        section={{
          id: "uploaded-map-att123",
          kind: "dm-notes",
          title: "Map: Vault",
          text: "Vault map",
          imageUrl: `/api/campaigns/${CAMPAIGN_ID}/attachments/att123`,
        }}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Push to players" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Sent ✓" })).toBeDisabled());
    const msgCall = fetchMock.mock.calls.find(([u]) => String(u).endsWith("/messages"));
    expect(JSON.parse(String((msgCall?.[1] as RequestInit)?.body))).toMatchObject({
      attachmentId: "att123",
      text: "Map: Vault",
    });

    // Local map fetch failure aborts push and surfaces Retry without calling /messages
    fetchMock.mockClear();
    rerender(
      <GuideSectionBlock
        key="local-fail"
        campaignId={CAMPAIGN_ID}
        section={{
          id: "local-map-fail",
          kind: "dm-notes",
          title: "Map: Missing",
          text: "Missing map",
          imageUrl: "/maps/local/veor/missing.jpg",
        }}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Push to players" }));
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent("Failed to attach map image. Please try again."),
    );
    expect(screen.getByRole("button", { name: "Retry" })).toBeEnabled();
    expect(fetchMock.mock.calls.some(([u]) => String(u).endsWith("/messages"))).toBe(false);
  });

  it("uploads a chapter map, handles upload/save failures, and clears upload error on chapter switch", async () => {
    const user = userEvent.setup();
    const fetchMock = mockApiFetch({
      [`GET /api/campaigns/${CAMPAIGN_ID}`]: () =>
        jsonResponse({ ...SAMPLE_CAMPAIGN, currentChapterId: "ch-1" }),
      [`POST /api/campaigns/${CAMPAIGN_ID}/attachments`]: () =>
        jsonResponse({ attachmentId: "att-99" }, 201),
      [`PUT /api/campaigns/${CAMPAIGN_ID}/guide/ch-1`]: () =>
        jsonResponse({ chapterId: "ch-1", sections: [] }, 200),
    });

    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);
    await waitFor(() => expect(screen.getByTestId("chapter-maps-panel")).toBeInTheDocument());

    const input = screen.getByLabelText("Upload chapter map") as HTMLInputElement;
    const file = new File(["img"], "dolindar-tomb.png", { type: "image/png" });
    await user.upload(input, file);

    await waitFor(() =>
      expect(screen.getByText("Chapter Maps (1)")).toBeInTheDocument(),
    );
    expect(screen.getByRole("img", { name: "Map: dolindar tomb" })).toHaveAttribute(
      "src",
      `/api/campaigns/${CAMPAIGN_ID}/attachments/att-99`,
    );

    // Simulate save failure after successful upload -> error surfaced, map not attached
    fetchMock.mockImplementationOnce(async () => jsonResponse({ attachmentId: "att-100" }, 201));
    fetchMock.mockImplementationOnce(async () => jsonResponse({ error: "Save rejected" }, 500));
    await user.upload(input, new File(["img2"], "failed-save.png", { type: "image/png" }));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Save rejected"));
    expect(screen.getByText("Chapter Maps (1)")).toBeInTheDocument();

    // Switching chapter clears the upload error
    await user.click(screen.getByRole("button", { name: "Next chapter" }));
    await waitFor(() => expect(screen.queryByText("Save rejected")).not.toBeInTheDocument());
  });
});
