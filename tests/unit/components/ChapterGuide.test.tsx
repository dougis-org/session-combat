import React from "react";
import { render, screen, waitFor, act, fireEvent, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ChapterGuide } from "@/lib/components/ChapterGuide/ChapterGuide";
import { GuideSectionBlock } from "@/lib/components/ChapterGuide/GuideSectionBlock";
import GuidePage from "@/app/campaigns/[id]/guide/page";
import type { Campaign, CampaignGuideChapter } from "@/lib/types";

const mockReplace = jest.fn();
const mockPush = jest.fn();
let mockParams: { id: string } = { id: "camp-1" };

jest.mock("next/navigation", () => ({
  useRouter: () => ({ replace: mockReplace, push: mockPush }),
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
    expect(within(blocks[1]).queryByRole("button", { name: "Push to players" })).toBeNull();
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
        jsonResponse({}, 200),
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
  it("T6/T7/T8: map upload PUTs the full array via the shared save path and leaves state unchanged on non-2xx", async () => {
    const user = userEvent.setup();
    const fetchMock = mockApiFetch({
      [`GET /api/campaigns/${CAMPAIGN_ID}`]: () =>
        jsonResponse({ ...SAMPLE_CAMPAIGN, currentChapterId: "ch-1" }),
      [`POST /api/campaigns/${CAMPAIGN_ID}/attachments`]: () =>
        jsonResponse({ attachmentId: "att-1" }, 201),
      [`PUT /api/campaigns/${CAMPAIGN_ID}/guide/ch-1`]: () => jsonResponse({}, 200),
    });
    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);
    await waitFor(() => expect(screen.getByTestId("chapter-maps-panel")).toBeInTheDocument());

    await user.upload(
      screen.getByLabelText("Upload chapter map"),
      new File(["img"], "tomb.png", { type: "image/png" }),
    );
    await waitFor(() => expect(screen.getByText("Chapter Maps (1)")).toBeInTheDocument());

    const put = fetchMock.mock.calls.find(([, init]) => (init as RequestInit)?.method === "PUT")!;
    const body = JSON.parse((put[1] as RequestInit).body as string) as { sections: { id: string; kind: string }[] };
    expect(body.sections.map((s) => s.id)).toEqual(["sec-1", "sec-2", "sec-3", "uploaded-map-att-1"]);
    expect(body.sections[3].kind).toBe("dm-notes");

    fetchMock.mockImplementationOnce(async () => jsonResponse({ attachmentId: "att-2" }, 201));
    fetchMock.mockImplementationOnce(async () => jsonResponse({ error: "nope" }, 400));
    await user.upload(
      screen.getByLabelText("Upload chapter map"),
      new File(["img"], "other.png", { type: "image/png" }),
    );
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("nope"));
    expect(screen.getByText("Chapter Maps (1)")).toBeInTheDocument();
  });
});

describe("ChapterGuide DM section editing", () => {
  const PUT_CH1 = `PUT /api/campaigns/${CAMPAIGN_ID}/guide/ch-1`;
  const MAP_SECTION = {
    id: "map-1",
    kind: "dm-notes" as const,
    title: "Cave",
    text: "A cave map.",
    imageUrl: "/maps/cave.png",
  };

  const ch1Sections = SAMPLE_GUIDE_CHAPTERS[0].sections;

  async function renderChapter(
    chapterId: string,
    guide: CampaignGuideChapter[] = SAMPLE_GUIDE_CHAPTERS,
    overrides: Record<string, RouteHandler> = {},
  ) {
    const fetchMock = mockApiFetch({
      [`GET /api/campaigns/${CAMPAIGN_ID}`]: () =>
        jsonResponse({ ...SAMPLE_CAMPAIGN, currentChapterId: chapterId }),
      [`GET /api/campaigns/${CAMPAIGN_ID}/guide`]: () => jsonResponse({ chapters: guide }),
      [`PUT /api/campaigns/${CAMPAIGN_ID}/guide/${chapterId}`]: () => jsonResponse({}, 200),
      ...overrides,
    });
    render(<ChapterGuide campaignId={CAMPAIGN_ID} />);
    await waitFor(() => expect(screen.getByTestId("chapter-maps-panel")).toBeInTheDocument());
    return fetchMock;
  }

  const puts = (fetchMock: jest.Mock) =>
    fetchMock.mock.calls
      .filter(([, init]) => (init as RequestInit | undefined)?.method === "PUT")
      .map(([, init]) => JSON.parse((init as RequestInit).body as string).sections as Array<Record<string, unknown>>);

  const blockFor = (text: string | RegExp) =>
    screen.getByText(text).closest("[data-testid='guide-section']") as HTMLElement;

  const guideWith = (chapterId: string, sections: CampaignGuideChapter["sections"]): CampaignGuideChapter[] => [
    { chapterId, sections },
  ];

  it("T14/T15: adds a section to an empty chapter with one PUT and renders it", async () => {
    const user = userEvent.setup();
    const fetchMock = await renderChapter("ch-3", SAMPLE_GUIDE_CHAPTERS);
    await user.click(screen.getByRole("button", { name: "Add section" }));
    await user.selectOptions(screen.getByLabelText("Kind"), "dm-notes");
    await user.type(screen.getByLabelText("Text"), "Remember the trap");
    await user.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() => expect(screen.getByText("Remember the trap")).toBeInTheDocument());
    const sent = puts(fetchMock);
    expect(sent).toHaveLength(1);
    expect(sent[0]).toHaveLength(1);
    expect(sent[0][0]).toMatchObject({ kind: "dm-notes", text: "Remember the trap" });
    expect(String(sent[0][0].id).length).toBeGreaterThan(0);
    expect(screen.queryByTestId("section-editor")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add section" })).toBeInTheDocument();
  });

  it("T16: Add section is disabled with a hint at 60 sections", async () => {
    const many = Array.from({ length: 60 }, (_, i) => ({ id: `s${i}`, kind: "dm-notes" as const, text: `note ${i}` }));
    await renderChapter("ch-1", guideWith("ch-1", many));
    expect(screen.getByRole("button", { name: "Add section" })).toBeDisabled();
    expect(screen.getByText(/limit.*60/i)).toBeInTheDocument();
  });

  it("T17: Edit shows a prefilled editor and saving updates the block", async () => {
    const user = userEvent.setup();
    const fetchMock = await renderChapter("ch-1");
    await user.click(within(blockFor("The rider works for the local guild.")).getByRole("button", { name: "Edit" }));
    expect(screen.getByLabelText("Text")).toHaveValue("The rider works for the local guild.");
    fireEvent.change(screen.getByLabelText("Text"), { target: { value: "Rider is a spy." } });
    await user.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() => expect(screen.getByText("Rider is a spy.")).toBeInTheDocument());
    const sent = puts(fetchMock)[0];
    expect(sent.map((x) => x.id)).toEqual(["sec-1", "sec-2", "sec-3"]);
    expect(sent[1]).toMatchObject({ id: "sec-2", text: "Rider is a spy.", title: "Secret Motive" });
    expect(sent[0]).toEqual(ch1Sections[0]);
    expect(sent[2]).toEqual(ch1Sections[2]);
  });

  it("T18: Push to players sends the edited text", async () => {
    const user = userEvent.setup();
    const fetchMock = await renderChapter("ch-1");
    await user.click(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Edit" }));
    fireEvent.change(screen.getByLabelText("Text"), { target: { value: "Bring the key at dawn." } });
    await user.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(screen.getByText("Bring the key at dawn.")).toBeInTheDocument());

    await user.click(within(blockFor("Bring the key at dawn.")).getByRole("button", { name: "Push to players" }));
    const msg = fetchMock.mock.calls.find(([u]) => String(u).endsWith("/messages"))!;
    expect(JSON.parse((msg[1] as RequestInit).body as string).text).toBe("Bring the key at dawn.");
  });

  it("T19: Cancel restores the original block with no request after confirming discard", async () => {
    const user = userEvent.setup();
    const fetchMock = await renderChapter("ch-1");
    await user.click(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Edit" }));
    fireEvent.change(screen.getByLabelText("Text"), { target: { value: "changed" } });
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    await user.click(screen.getByRole("button", { name: "Discard changes" }));
    expect(screen.getByText("Bring the key before midnight.")).toBeInTheDocument();
    expect(screen.queryByTestId("section-editor")).not.toBeInTheDocument();
    expect(puts(fetchMock)).toHaveLength(0);
  });

  it("T20: editing a map section keeps imageUrl and hides the kind select", async () => {
    const user = userEvent.setup();
    const fetchMock = await renderChapter("ch-1", guideWith("ch-1", [...ch1Sections, MAP_SECTION]));
    await user.click(within(blockFor("A cave map.")).getByRole("button", { name: "Edit" }));
    expect(screen.queryByLabelText("Kind")).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: "Deep Cave" } });
    await user.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() => expect(screen.getByText("Deep Cave")).toBeInTheDocument());
    const saved = puts(fetchMock)[0].find((x) => x.id === "map-1");
    expect(saved).toMatchObject({ title: "Deep Cave", imageUrl: "/maps/cave.png", text: "A cave map." });
  });

  it("T20/T21: Delete opens modal confirmation; Keep section or Escape sends nothing, Delete section removes it", async () => {
    const user = userEvent.setup();
    const fetchMock = await renderChapter("ch-1");
    const block = () => blockFor("Bring the key before midnight.");
    await user.click(within(block()).getByRole("button", { name: "Delete" }));
    expect(screen.getByRole("dialog", { name: "Delete section?" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Keep section" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(puts(fetchMock)).toHaveLength(0);
    expect(screen.getByText("Bring the key before midnight.")).toBeInTheDocument();

    await user.click(within(block()).getByRole("button", { name: "Delete" }));
    expect(screen.getByRole("dialog", { name: "Delete section?" })).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(puts(fetchMock)).toHaveLength(0);

    await user.click(within(block()).getByRole("button", { name: "Delete" }));
    await user.click(screen.getByRole("button", { name: "Delete section" }));
    await waitFor(() => expect(screen.queryByText("Bring the key before midnight.")).not.toBeInTheDocument());
    expect(puts(fetchMock)[0].map((x) => x.id)).toEqual(["sec-1", "sec-2"]);
  });

  it("T23: deleting the only section shows the empty state with Add section", async () => {
    const user = userEvent.setup();
    const fetchMock = await renderChapter("ch-2");
    await user.click(screen.getByRole("button", { name: "Delete" }));
    await user.click(screen.getByRole("button", { name: "Delete section" }));
    await waitFor(() =>
      expect(screen.getByText(/no guide content is available for this chapter/i)).toBeInTheDocument(),
    );
    expect(puts(fetchMock)[0]).toEqual([]);
    expect(screen.getByRole("button", { name: "Add section" })).toBeInTheDocument();
  });

  it("T24/T25: Move up on the third section PUTs a, c, b; boundary controls disabled", async () => {
    const user = userEvent.setup();
    const fetchMock = await renderChapter("ch-1");
    const ups = screen.getAllByRole("button", { name: "Move up" });
    const downs = screen.getAllByRole("button", { name: "Move down" });
    expect(ups[0]).toBeDisabled();
    expect(downs[downs.length - 1]).toBeDisabled();
    await user.click(ups[2]);
    await waitFor(() => expect(puts(fetchMock)).toHaveLength(1));
    expect(puts(fetchMock)[0].map((x) => x.id)).toEqual(["sec-1", "sec-3", "sec-2"]);
    await waitFor(() =>
      expect(screen.getAllByTestId("guide-section").map((el) => el.textContent)[1]).toMatch(/Crumpled Note/),
    );
  });

  it("T26: map sections are unaffected by reordering text sections", async () => {
    const user = userEvent.setup();
    const fetchMock = await renderChapter(
      "ch-1",
      guideWith("ch-1", [ch1Sections[0], MAP_SECTION, ch1Sections[1], ch1Sections[2]]),
    );
    const mapBlock = blockFor("A cave map.");
    expect(within(mapBlock).queryByRole("button", { name: /Move/ })).not.toBeInTheDocument();
    await user.click(within(blockFor("The rider works for the local guild.")).getByRole("button", { name: "Move up" }));
    await waitFor(() => expect(puts(fetchMock)).toHaveLength(1));
    expect(puts(fetchMock)[0].map((x) => x.id)).toEqual(["sec-2", "map-1", "sec-1", "sec-3"]);
  });

  it("T27: a 400 shows the server message and keeps the editor open", async () => {
    const user = userEvent.setup();
    await renderChapter("ch-1", SAMPLE_GUIDE_CHAPTERS, {
      [PUT_CH1]: () => jsonResponse({ error: "text must be a non-empty string" }, 400),
    });
    await user.click(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Edit" }));
    fireEvent.change(screen.getByLabelText("Text"), { target: { value: "Edited" } });
    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("text must be a non-empty string");
    expect(screen.getByTestId("section-editor")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    await user.click(screen.getByRole("button", { name: "Discard changes" }));
    expect(screen.getByText("Bring the key before midnight.")).toBeInTheDocument();
    expect(screen.queryByText("Edited")).not.toBeInTheDocument();
  });

  it("reports failed delete and move saves without changing the list", async () => {
    const user = userEvent.setup();
    await renderChapter("ch-1", SAMPLE_GUIDE_CHAPTERS, {
      [PUT_CH1]: () => jsonResponse({ error: "boom" }, 500),
    });
    await user.click(screen.getAllByRole("button", { name: "Move down" })[0]);
    expect(await screen.findByRole("alert")).toHaveTextContent("boom");
    expect(screen.getAllByTestId("guide-section")[0].textContent).toMatch(/At the Crossroads/);

    await user.click(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Delete" }));
    await user.click(screen.getByRole("button", { name: "Delete section" }));
    await waitFor(() => expect(screen.getAllByRole("alert").length).toBeGreaterThan(0));
    expect(screen.getByText("Bring the key before midnight.")).toBeInTheDocument();
  });

  it("T28: section controls are disabled while a save is in flight", async () => {
    const user = userEvent.setup();
    let release!: () => void;
    const gate = new Promise<void>((r) => { release = r; });
    await renderChapter("ch-1", SAMPLE_GUIDE_CHAPTERS, {
      [PUT_CH1]: async () => { await gate; return { ok: true, status: 200, json: async () => ({}) }; },
    });
    await user.click(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Edit" }));
    fireEvent.change(screen.getByLabelText("Text"), { target: { value: "Edited" } });
    await user.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() => expect(screen.getByRole("button", { name: "Save" })).toBeDisabled());
    for (const name of ["Add section", "Edit", "Delete", "Move up", "Move down"]) {
      for (const btn of screen.getAllByRole("button", { name })) expect(btn).toBeDisabled();
    }
    act(() => release());
    await waitFor(() => expect(screen.queryByTestId("section-editor")).not.toBeInTheDocument());
    expect(screen.getByText("Edited")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add section" })).toBeEnabled();
  });
  it("shows a generic error and leaves the list unchanged when the PUT rejects", async () => {
    const user = userEvent.setup();
    await renderChapter("ch-1", SAMPLE_GUIDE_CHAPTERS, {
      [PUT_CH1]: () => Promise.reject(new Error("network down")),
    });
    await user.click(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Edit" }));
    fireEvent.change(screen.getByLabelText("Text"), { target: { value: "Edited" } });
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Failed to save chapter guide.");
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    await user.click(screen.getByRole("button", { name: "Discard changes" }));
    expect(screen.getByText("Bring the key before midnight.")).toBeInTheDocument();
  });

  it("moves focus into the editor and back to Edit/Add section when it closes", async () => {
    const user = userEvent.setup();
    await renderChapter("ch-1");
    await user.click(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Edit" }));
    expect(screen.getByLabelText("Kind")).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Edit" })).toHaveFocus();

    await user.click(screen.getByRole("button", { name: "Add section" }));
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.getByRole("button", { name: "Add section" })).toHaveFocus();
  });

  it("T14/T15/T16: clean open editor switches chapters without prompting; dirty editor prompts and preserves or discards", async () => {
    const user = userEvent.setup();
    await renderChapter("ch-2");

    // T16: clean open editor switches immediately with no dialog
    await user.click(screen.getByRole("button", { name: "Add section" }));
    await user.click(screen.getByRole("button", { name: "Previous chapter" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Road to the Inn" })).toBeInTheDocument();

    // T14/T15: dirty editor prompts on Next chapter, Previous chapter, and Chapter select
    await user.click(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Edit" }));
    fireEvent.change(screen.getByLabelText("Text"), { target: { value: "Unsaved draft" } });

    await user.click(screen.getByRole("button", { name: "Next chapter" }));
    expect(screen.getByRole("dialog", { name: "Discard unsaved changes?" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Road to the Inn" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Keep editing" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Text")).toHaveValue("Unsaved draft");

    await user.selectOptions(screen.getByLabelText("Chapter"), "ch-3");
    expect(screen.getByRole("dialog", { name: "Discard unsaved changes?" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Discard changes" }));
    expect(screen.getByRole("heading", { name: "Quiet Epilogue" })).toBeInTheDocument();

    // Verify Previous chapter also prompts when dirty
    await user.click(screen.getByRole("button", { name: "Add section" }));
    fireEvent.change(screen.getByLabelText("Text"), { target: { value: "New note" } });
    await user.click(screen.getByRole("button", { name: "Previous chapter" }));
    expect(screen.getByRole("dialog", { name: "Discard unsaved changes?" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Discard changes" }));
    expect(screen.getByRole("heading", { name: "The Watchtower" })).toBeInTheDocument();
  });

  it("T17/T18: dirty Cancel opens discard dialog; clean Cancel closes immediately", async () => {
    const user = userEvent.setup();
    const fetchMock = await renderChapter("ch-1");

    // T18: clean Cancel closes with no dialog
    await user.click(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Edit" }));
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.queryByTestId("section-editor")).not.toBeInTheDocument();

    // T17: dirty Cancel prompts; Keep editing keeps editor open; Discard changes closes without PUT
    await user.click(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Edit" }));
    fireEvent.change(screen.getByLabelText("Text"), { target: { value: "Dirty edit" } });
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.getByRole("dialog", { name: "Discard unsaved changes?" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Keep editing" }));
    expect(screen.getByLabelText("Text")).toHaveValue("Dirty edit");

    await user.click(screen.getByRole("button", { name: "Cancel" }));
    await user.click(screen.getByRole("button", { name: "Discard changes" }));
    expect(screen.queryByTestId("section-editor")).not.toBeInTheDocument();
    expect(puts(fetchMock)).toHaveLength(0);
  });

  it("T19-guard: clicking a same-origin link while dirty prompts and navigates only on confirm", async () => {
    const user = userEvent.setup();
    mockApiFetch({
      [`GET /api/campaigns/${CAMPAIGN_ID}`]: () =>
        jsonResponse({ ...SAMPLE_CAMPAIGN, currentChapterId: "ch-1" }),
    });
    render(
      <div>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/campaigns/camp-1">Back to campaign</a>
        <ChapterGuide campaignId={CAMPAIGN_ID} />
      </div>,
    );
    await waitFor(() => expect(screen.getByTestId("chapter-maps-panel")).toBeInTheDocument());

    await user.click(screen.getByRole("button", { name: "Add section" }));
    fireEvent.change(screen.getByLabelText("Text"), { target: { value: "Unsaved" } });

    const navLink = screen.getByRole("link", { name: "Back to campaign" });
    await user.click(navLink);

    expect(await screen.findByRole("dialog", { name: "Discard unsaved changes?" })).toBeInTheDocument();
    expect(mockPush).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Keep editing" }));
    expect(mockPush).not.toHaveBeenCalled();

    await user.click(navLink);
    await user.click(await screen.findByRole("button", { name: "Discard changes" }));
    expect(mockPush).toHaveBeenCalledWith("/campaigns/camp-1");
  });

  it("T22: updates guideMap from 200 response sections and clears empty chapter", async () => {
    const user = userEvent.setup();
    await renderChapter("ch-2", SAMPLE_GUIDE_CHAPTERS, {
      [`PUT /api/campaigns/${CAMPAIGN_ID}/guide/ch-2`]: () =>
        jsonResponse({
          chapterId: "ch-2",
          sections: [
            { id: "sec-4", kind: "read-aloud", title: "Server Normalized", text: "Normalized text." },
          ],
        }),
    });

    await user.click(screen.getByRole("button", { name: "Edit" }));
    fireEvent.change(screen.getByLabelText("Text"), { target: { value: "Client text" } });
    await user.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(screen.getByText("Server Normalized")).toBeInTheDocument());
    expect(screen.getByText("Normalized text.")).toBeInTheDocument();
  });

  it("T23-abort: unmounting while PUT is in flight aborts signal and ignores late AbortError or resolution", async () => {
    const user = userEvent.setup();
    const errorSpy = jest.spyOn(console, "error").mockImplementation();
    let capturedSignal: AbortSignal | undefined;
    let rejectPut!: (reason?: unknown) => void;
    mockApiFetch({
      [`GET /api/campaigns/${CAMPAIGN_ID}`]: () =>
        jsonResponse({ ...SAMPLE_CAMPAIGN, currentChapterId: "ch-1" }),
      [`GET /api/campaigns/${CAMPAIGN_ID}/guide`]: () =>
        jsonResponse({ chapters: SAMPLE_GUIDE_CHAPTERS }),
    });
    const baseFetch = global.fetch as jest.Mock;
    global.fetch = jest.fn((url: string, init?: RequestInit) => {
      if (init?.method === "PUT") {
        capturedSignal = init.signal ?? undefined;
        return new Promise((_resolve, reject) => {
          rejectPut = reject;
        });
      }
      return baseFetch(url, init);
    }) as unknown as typeof fetch;

    const { unmount } = render(<ChapterGuide campaignId={CAMPAIGN_ID} />);
    await waitFor(() => expect(screen.getByTestId("chapter-maps-panel")).toBeInTheDocument());

    await user.click(screen.getByRole("button", { name: "Add section" }));
    fireEvent.change(screen.getByLabelText("Text"), { target: { value: "In flight" } });
    await user.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() => expect(capturedSignal).toBeDefined());
    expect(capturedSignal!.aborted).toBe(false);
    // Chapter navigation is disabled while save is in flight
    expect(screen.getByRole("button", { name: "Next chapter" })).toBeDisabled();
    expect(screen.getByLabelText("Chapter")).toBeDisabled();

    unmount();
    expect(capturedSignal!.aborted).toBe(true);

    const abortErr = new Error("Aborted");
    abortErr.name = "AbortError";
    await act(async () => {
      rejectPut(abortErr);
      await Promise.resolve();
    });
    expect(errorSpy).not.toHaveBeenCalled();

    // Also verify a late 200 resolution after unmount is ignored cleanly
    let resolvePut!: (value: unknown) => void;
    global.fetch = jest.fn((url: string, init?: RequestInit) => {
      if (init?.method === "PUT") {
        return new Promise((resolve) => {
          resolvePut = resolve;
        });
      }
      return baseFetch(url, init);
    }) as unknown as typeof fetch;

    const second = render(<ChapterGuide campaignId={CAMPAIGN_ID} />);
    await waitFor(() => expect(screen.getByTestId("chapter-maps-panel")).toBeInTheDocument());
    await user.click(screen.getByRole("button", { name: "Add section" }));
    fireEvent.change(screen.getByLabelText("Text"), { target: { value: "Late resolve" } });
    await user.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(resolvePut).toBeDefined());

    second.unmount();
    await act(async () => {
      resolvePut({ ok: true, status: 200, json: async () => ({ sections: [] }) });
      await Promise.resolve();
    });
    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it("T24: renders section count beside Add section and announces save, move, and delete via role=status", async () => {
    const user = userEvent.setup();
    await renderChapter("ch-1");
    expect(screen.getByText("3 / 60 sections")).toBeInTheDocument();

    // Save announcement
    await user.click(screen.getByRole("button", { name: "Add section" }));
    fireEvent.change(screen.getByLabelText("Text"), { target: { value: "Fourth" } });
    await user.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Chapter guide saved"));
    expect(screen.getByText("4 / 60 sections")).toBeInTheDocument();

    // Move announcement
    const ups = screen.getAllByRole("button", { name: "Move up" });
    await user.click(ups[3]);
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent("Section moved to position 3 of 4"),
    );

    // Delete announcement
    await user.click(within(blockFor("Fourth")).getByRole("button", { name: "Delete" }));
    await user.click(screen.getByRole("button", { name: "Delete section" }));
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent("Section deleted, 3 remaining"),
    );
    expect(screen.getByText("3 / 60 sections")).toBeInTheDocument();
  });

  it("T25: keeps focus on same move button after reorder or switches to opposite button at boundary", async () => {
    const user = userEvent.setup();
    await renderChapter("ch-1");

    // Move third section (sec-3) up to index 1 -> Move up is still enabled, stays focused
    await user.click(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Move up" }));
    await waitFor(() =>
      expect(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Move up" })).toHaveFocus(),
    );

    // Move sec-3 up again to index 0 (boundary) -> Move up is now disabled, focus moves to Move down
    await user.click(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Move up" }));
    await waitFor(() =>
      expect(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Move down" })).toHaveFocus(),
    );
  });

  it("T26: moves focus after delete to next Edit, else previous Edit, else Add section", async () => {
    const user = userEvent.setup();
    await renderChapter("ch-1");

    // Delete first section (sec-1) -> focus moves to next (sec-2)'s Edit button
    await user.click(within(blockFor(/Rain taps against the lantern/)).getByRole("button", { name: "Delete" }));
    await user.click(screen.getByRole("button", { name: "Delete section" }));
    await waitFor(() =>
      expect(within(blockFor("The rider works for the local guild.")).getByRole("button", { name: "Edit" })).toHaveFocus(),
    );

    // Delete last section (sec-3) -> focus moves to previous (sec-2)'s Edit button
    await user.click(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Delete" }));
    await user.click(screen.getByRole("button", { name: "Delete section" }));
    await waitFor(() =>
      expect(within(blockFor("The rider works for the local guild.")).getByRole("button", { name: "Edit" })).toHaveFocus(),
    );

    // Delete remaining section (sec-2) -> focus moves to Add section
    await user.click(within(blockFor("The rider works for the local guild.")).getByRole("button", { name: "Delete" }));
    await user.click(screen.getByRole("button", { name: "Delete section" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Add section" })).toHaveFocus());
  });

  it("T27-retry: failed PUT preserves draft and succeeds on retry", async () => {
    const user = userEvent.setup();
    let failNext = true;
    await renderChapter("ch-1", SAMPLE_GUIDE_CHAPTERS, {
      [PUT_CH1]: () =>
        failNext
          ? jsonResponse({ error: "Chapter not found" }, 404)
          : jsonResponse({}, 200),
    });

    await user.click(within(blockFor("Bring the key before midnight.")).getByRole("button", { name: "Edit" }));
    fireEvent.change(screen.getByLabelText("Text"), { target: { value: "Retried text" } });
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Chapter not found");
    expect(screen.getByLabelText("Text")).toHaveValue("Retried text");

    failNext = false;
    await user.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(screen.getByText("Retried text")).toBeInTheDocument());
  });

  it("blocks map upload before posting the file when the chapter is at the section cap", async () => {
    const user = userEvent.setup();
    const many = Array.from({ length: 60 }, (_, i) => ({ id: `s${i}`, kind: "dm-notes" as const, text: `n${i}` }));
    const fetchMock = await renderChapter("ch-1", guideWith("ch-1", many));
    await user.upload(
      screen.getByLabelText("Upload chapter map"),
      new File(["img"], "x.png", { type: "image/png" }),
    );
    expect(await screen.findByText(/section limit \(60\) reached.*map/i)).toBeInTheDocument();
    expect(fetchMock.mock.calls.some(([u]) => String(u).endsWith("/attachments"))).toBe(false);
  });
});
