import { getDatabase } from "@/lib/db";
import type { Campaign, MemberStatus } from "@/lib/types";

const ALLOWED_ORIGINS_RE = /^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?$/;

function resolveTestOrigin(baseUrl: string): string {
  const { origin } = new URL(baseUrl);
  if (!ALLOWED_ORIGINS_RE.test(origin)) {
    throw new Error(`Disallowed test baseUrl origin: ${origin}`);
  }
  return origin;
}

async function assertCreated(res: Response, action: string): Promise<void> {
  if (res.status !== 201) {
    throw new Error(`Failed to ${action} (${res.status}): ${await res.text()}`);
  }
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
  await assertCreated(res, "create test campaign");
  return (await res.json()) as Campaign;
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
  await assertCreated(inviteRes, "invite campaign member");
  if (status !== "invited") {
    const db = await getDatabase();
    await db
      .collection("campaignMembers")
      .updateOne({ campaignId, userId }, { $set: { status } });
  }
}
