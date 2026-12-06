import { postSceneMessage } from "@/lib/utils/sceneMessages";
import type { CampaignMessage } from "@/lib/types";

const MOCK_MSG: CampaignMessage = {
  id: "msg-1",
  campaignId: "camp-1",
  senderId: "u1",
  senderName: "DM",
  text: "A cold wind blows.",
  visibility: { scope: "group" },
  createdAt: new Date("2026-01-01T00:00:00Z"),
  kind: "scene",
};

describe("postSceneMessage", () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it("T4.1: posts group-visible scene message without attachmentId when null", async () => {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => MOCK_MSG,
    });
    global.fetch = fetchMock as unknown as typeof fetch;

    const result = await postSceneMessage("camp/1", null, "Line 1\n\nLine 2");

    expect(result).toEqual({ message: MOCK_MSG });
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/campaigns/camp%2F1/messages",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "scene",
          text: "Line 1\n\nLine 2",
          visibility: { scope: "group" },
        }),
      },
    );
  });

  it("T4.2: includes attachmentId when provided", async () => {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ...MOCK_MSG, attachmentId: "att-1" }),
    });
    global.fetch = fetchMock as unknown as typeof fetch;

    const result = await postSceneMessage("camp-1", "att-1", "Caption");

    expect(result).toEqual({ message: { ...MOCK_MSG, attachmentId: "att-1" } });
    const body = JSON.parse(fetchMock.mock.calls[0][1].body as string);
    expect(body).toEqual({
      kind: "scene",
      attachmentId: "att-1",
      text: "Caption",
      visibility: { scope: "group" },
    });
  });

  it("T4.3: returns server error message on non-OK response and fallback when body has no error or invalid JSON", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ error: "Only DMs can post scenes" }),
    }) as unknown as typeof fetch;

    await expect(postSceneMessage("camp-1", null, "Hi")).resolves.toEqual({
      error: "Only DMs can post scenes",
    });

    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: async () => {
        throw new Error("not json");
      },
    }) as unknown as typeof fetch;

    await expect(postSceneMessage("camp-1", null, "Hi")).resolves.toEqual({
      error: "Failed to post scene. Please try again.",
    });
  });
});
