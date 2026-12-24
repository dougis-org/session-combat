import { makeAuthedHeaders } from "../helpers/server";
import { registerTestUser } from "../helpers/users";

describe("party-campaign link survives reads and edits", () => {
  let baseUrl: string;
  let cookie: string;
  let campaignId: string;
  let partyId: string;

  const headers = () => makeAuthedHeaders(cookie);
  const listed = async () => {
    const res = await fetch(`${baseUrl}/api/parties`, { headers: headers() });
    const parties = (await res.json()) as Array<{ id: string; campaignId?: string }>;
    return parties.find((p) => p.id === partyId);
  };
  const update = (body: Record<string, unknown>) =>
    fetch(`${baseUrl}/api/parties/${partyId}`, { // nosemgrep
      method: "PUT",
      headers: headers(),
      body: JSON.stringify(body),
    });

  beforeAll(async () => {
    baseUrl = process.env.TEST_BASE_URL!;
    if (!baseUrl) throw new Error("TEST_BASE_URL not set");
    ({ cookie } = await registerTestUser(baseUrl, "party-campaign-link"));

    const campaign = await fetch(`${baseUrl}/api/campaigns`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify({ name: "Link Campaign", status: "active" }),
    });
    campaignId = ((await campaign.json()) as { id: string }).id;

    const party = await fetch(`${baseUrl}/api/parties`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify({ name: "Linked Party", campaignId }),
    });
    partyId = ((await party.json()) as { id: string }).id;
  }, 30000);

  it("T7: lists the link and keeps it through a rename", async () => {
    expect((await listed())?.campaignId).toBe(campaignId);
    expect((await update({ name: "Renamed Party" })).status).toBe(200);
    expect((await listed())?.campaignId).toBe(campaignId);
  });

  it("T8: an empty campaignId unlinks", async () => {
    expect((await update({ campaignId: "" })).status).toBe(200);
    expect(await listed()).not.toHaveProperty("campaignId");
  });
});
