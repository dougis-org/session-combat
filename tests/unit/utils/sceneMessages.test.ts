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

  it("T4.1–T4.3: posts scene messages with/without attachmentId and handles error/fallback responses", async () => {
    const fetchMock = jest.fn()
      .mockResolvedValueOnce({ ok: true, json: jest.fn().mockResolvedValue(MOCK_MSG) })
      .mockResolvedValueOnce({ ok: true, json: jest.fn().mockResolvedValue({ ...MOCK_MSG, attachmentId: "att-1" }) })
      .mockResolvedValueOnce({ ok: false, json: jest.fn().mockResolvedValue({ error: "Only DMs can post scenes" }) })
      .mockResolvedValueOnce({ ok: false, json: jest.fn().mockRejectedValue(new Error("not json")) });
    global.fetch = fetchMock as unknown as typeof fetch;

    expect(await postSceneMessage("camp/1", null, "Line 1\n\nLine 2")).toEqual({ message: MOCK_MSG });
    expect(fetchMock).toHaveBeenNthCalledWith(1, "/api/campaigns/camp%2F1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "scene", text: "Line 1\n\nLine 2", visibility: { scope: "group" } }),
    });

    expect(await postSceneMessage("camp-1", "att-1", "Caption")).toEqual({
      message: { ...MOCK_MSG, attachmentId: "att-1" },
    });
    expect(JSON.parse(fetchMock.mock.calls[1][1].body as string)).toEqual({
      kind: "scene",
      attachmentId: "att-1",
      text: "Caption",
      visibility: { scope: "group" },
    });

    await expect(postSceneMessage("camp-1", null, "Hi")).resolves.toEqual({ error: "Only DMs can post scenes" });
    await expect(postSceneMessage("camp-1", null, "Hi")).resolves.toEqual({
      error: "Failed to post scene. Please try again.",
    });
  });
});
