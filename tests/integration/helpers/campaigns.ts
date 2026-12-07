import { getDatabase } from "@/lib/db";
import type { Campaign, MemberStatus } from "@/lib/types";

const CAMPAIGN_ID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ALLOWED_TEST_HOSTS = new Set(["localhost", "127.0.0.1"]);

function resolveTestOrigin(baseUrl: string): string {
  const parsed = new URL(baseUrl);
  const validProtocol = parsed.protocol === "http:" || parsed.protocol === "https:";
  if (!validProtocol || !ALLOWED_TEST_HOSTS.has(parsed.hostname)) {
    throw new Error(`Disallowed test baseUrl origin: ${parsed.origin}`);
  }
  return parsed.origin;
}

export async function createTestCampaign(
  baseUrl: string,
  cookie: string,
  body: Record<string, unknown> = { name: "Integration Test Campaign" },
): Promise<Campaign> {
  const origin = resolveTestOrigin(baseUrl);
  const res = await fetch(`${origin}/api/campaigns`, { // nosemgrep
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: cookie },
    body: JSON.stringify(body),
  });
  if (res.status !== 201) {
    throw new Error(`Failed to create test campaign (${res.status}): ${await res.text()}`);
  }
  const campaign = (await res.json()) as Campaign;
  if (!CAMPAIGN_ID_RE.test(campaign.id)) {
    throw new Error(`Unexpected campaign id: ${campaign.id}`);
  }
  return campaign;
}

export async function addCampaignMemberWithStatus(
  baseUrl: string,
  campaignId: string,
  dmCookie: string,
  userId: string,
  status: MemberStatus,
): Promise<void> {
  const origin = resolveTestOrigin(baseUrl);
  const inviteRes = await fetch(
    `${origin}/api/campaigns/${encodeURIComponent(campaignId)}/members`, // nosemgrep
    {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: dmCookie },
      body: JSON.stringify({ userId }),
    },
  );
  if (inviteRes.status !== 201) {
    throw new Error(`Failed to invite campaign member (${inviteRes.status}): ${await inviteRes.text()}`);
  }
  if (status !== "invited") {
    const db = await getDatabase();
    await db
      .collection("campaignMembers")
      .updateOne({ campaignId, userId }, { $set: { status } });
  }
}
