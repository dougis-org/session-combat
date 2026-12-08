/**
 * @jest-environment node
 */
import { DELETE } from "@/app/api/campaigns/[id]/characters/[cid]/route";
import * as shareRepo from "@/lib/storage/shareRepo";
import { getMember } from "@/lib/storage/membershipRepo";
import * as partyRepo from "@/lib/storage/partyRepo";
import * as characterRepo from "@/lib/storage/characterRepo";
import { CampaignMember, Character } from "@/lib/types";
import {
  MOCK_AUTH,
  makeRouteRequest,
  mockAuthState,
  itReturns401WithParams,
} from "@/tests/unit/helpers/route.test.helpers";

jest.mock("@/lib/middleware", () =>
  require("@/tests/unit/helpers/route.test.helpers").createMockMiddleware()
);

jest.mock("@/lib/storage/shareRepo", () => ({
  removeShare: jest.fn(),
}));

jest.mock("@/lib/storage/membershipRepo", () => ({
  getMember: jest.fn(),
}));

jest.mock("@/lib/storage/partyRepo", () => ({
  setPartyMemberLeftAt: jest.fn(),
}));

jest.mock("@/lib/storage/characterRepo", () => ({
  loadCharacterById: jest.fn(),
}));

const mockedStorage = {
  removeShare: jest.mocked(shareRepo).removeShare,
  getMember: jest.mocked(getMember),
};
const mockedPartyRepo = jest.mocked(partyRepo);
const mockedCharacterRepo = jest.mocked(characterRepo);

const CAMPAIGN_ID = "camp-1";
const CHARACTER_ID = "char-1";
const PARAMS = Promise.resolve({ id: CAMPAIGN_ID, cid: CHARACTER_ID });

const ACTIVE_PLAYER: CampaignMember = {
  id: "mem-1",
  campaignId: CAMPAIGN_ID,
  userId: MOCK_AUTH.userId,
  role: "player",
  status: "active",
  history: [],
};

const OWN_CHARACTER = {
  id: CHARACTER_ID,
  userId: MOCK_AUTH.userId,
  name: "Hero",
} as unknown as Character;

const makeDeleteRequest = () =>
  makeRouteRequest(
    `http://localhost/api/campaigns/${CAMPAIGN_ID}/characters/${CHARACTER_ID}`,
    "DELETE"
  );

beforeEach(() => {
  jest.clearAllMocks();
  mockAuthState.payload = MOCK_AUTH;
});

describe("DELETE /api/campaigns/[id]/characters/[cid]", () => {
  describe("unauthenticated", () => {
    itReturns401WithParams(DELETE, makeDeleteRequest, PARAMS);
  });

  it("T5-1: returns 403 when caller is not a member", async () => {
    mockedStorage.getMember.mockResolvedValue(null);
    const response = await DELETE(makeDeleteRequest(), { params: PARAMS });
    expect(response.status).toBe(403);
  });

  it("T5-1b: returns 403 when caller is an active dm", async () => {
    mockedStorage.getMember.mockResolvedValue({ ...ACTIVE_PLAYER, role: "dm" });
    const response = await DELETE(makeDeleteRequest(), { params: PARAMS });
    expect(response.status).toBe(403);
  });

  it("T5-2: returns 404 when character not found", async () => {
    mockedStorage.getMember.mockResolvedValue(ACTIVE_PLAYER);
    mockedCharacterRepo.loadCharacterById.mockResolvedValue(null);
    const response = await DELETE(makeDeleteRequest(), { params: PARAMS });
    expect(response.status).toBe(404);
  });

  it("T5-3: returns 403 when character is owned by someone else", async () => {
    mockedStorage.getMember.mockResolvedValue(ACTIVE_PLAYER);
    mockedCharacterRepo.loadCharacterById.mockResolvedValue({
      ...OWN_CHARACTER,
      userId: "other-user",
    });
    const response = await DELETE(makeDeleteRequest(), { params: PARAMS });
    expect(response.status).toBe(403);
  });

  it("T5-4: returns 404 when removeShare returns false", async () => {
    mockedStorage.getMember.mockResolvedValue(ACTIVE_PLAYER);
    mockedCharacterRepo.loadCharacterById.mockResolvedValue(OWN_CHARACTER);
    mockedStorage.removeShare.mockResolvedValue(false);
    const response = await DELETE(makeDeleteRequest(), { params: PARAMS });
    expect(response.status).toBe(404);
  });

  it("T5-5: returns 204 on successful unshare", async () => {
    mockedStorage.getMember.mockResolvedValue(ACTIVE_PLAYER);
    mockedCharacterRepo.loadCharacterById.mockResolvedValue(OWN_CHARACTER);
    mockedStorage.removeShare.mockResolvedValue(true);
    mockedPartyRepo.setPartyMemberLeftAt.mockResolvedValue();
    const response = await DELETE(makeDeleteRequest(), { params: PARAMS });
    expect(response.status).toBe(204);
  });

  it("B4-1: calls setPartyMemberLeftAt after successful unshare", async () => {
    mockedStorage.getMember.mockResolvedValue(ACTIVE_PLAYER);
    mockedCharacterRepo.loadCharacterById.mockResolvedValue(OWN_CHARACTER);
    mockedStorage.removeShare.mockResolvedValue(true);
    mockedPartyRepo.setPartyMemberLeftAt.mockResolvedValue();
    await DELETE(makeDeleteRequest(), { params: PARAMS });
    expect(mockedPartyRepo.setPartyMemberLeftAt).toHaveBeenCalledWith(
      CAMPAIGN_ID,
      CHARACTER_ID,
      expect.any(Date)
    );
  });

  it("B4-2: cleanup error does not change 204 response", async () => {
    mockedStorage.getMember.mockResolvedValue(ACTIVE_PLAYER);
    mockedCharacterRepo.loadCharacterById.mockResolvedValue(OWN_CHARACTER);
    mockedStorage.removeShare.mockResolvedValue(true);
    mockedPartyRepo.setPartyMemberLeftAt.mockRejectedValue(new Error("cleanup failed"));
    const response = await DELETE(makeDeleteRequest(), { params: PARAMS });
    expect(response.status).toBe(204);
  });
});

describe("DELETE /api/campaigns/[id]/characters/[cid] — id validation", () => {
  const INVALID_IDS: Array<[string, string]> = [
    ["empty", ""],
    ["201 chars", "a".repeat(201)],
    ["whitespace-only", "   "],
  ];

  it.each(INVALID_IDS)("returns 400 for %s campaign id without touching storage", async (_l, id) => {
    const response = await DELETE(makeDeleteRequest(), {
      params: Promise.resolve({ id, cid: CHARACTER_ID }),
    });
    expect(response.status).toBe(400);
    expect(mockedStorage.getMember).not.toHaveBeenCalled();
    expect(mockedStorage.removeShare).not.toHaveBeenCalled();
  });

  it.each(INVALID_IDS)("returns 400 for %s character id without touching storage", async (_l, cid) => {
    const response = await DELETE(makeDeleteRequest(), {
      params: Promise.resolve({ id: CAMPAIGN_ID, cid }),
    });
    expect(response.status).toBe(400);
    expect(mockedStorage.getMember).not.toHaveBeenCalled();
    expect(mockedStorage.removeShare).not.toHaveBeenCalled();
  });
});
