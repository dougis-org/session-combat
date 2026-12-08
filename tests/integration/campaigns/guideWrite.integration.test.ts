/**
 * @jest-environment node
 */
import { randomUUID } from "crypto";
import { connectToDatabase, closeDatabase, getDatabase } from "@/lib/db";
import { GLOBAL_USER_ID } from "@/lib/constants";
import { saveCampaignTemplate } from "@/lib/storage/campaignTemplateRepo";
import { registerTestUser } from "../helpers/users";
import { addCampaignMemberWithStatus, createTestCampaign } from "../helpers/campaigns";
import type { Campaign, CampaignTemplate } from "@/lib/types";

interface UserCtx {
  cookie: string;
  userId: string;
}
type Section = { id: string; kind: string; title?: string; text: string };

const SECRET = "DM-only secret that must never leak";
const sec = (id: string, text = `text ${id}`, kind = "dm-notes"): Section => ({ id, kind, text });

describe("PUT/DELETE /api/campaigns/[id]/guide/[chapterId] integration", () => {
  const users: Record<string, UserCtx> = {};
  let base: string;
  let campaign: Campaign;

  const url = (campaignId: string, chapterId: string) =>
    `${base}/api/campaigns/${encodeURIComponent(campaignId)}/guide/${encodeURIComponent(chapterId)}`;
  const guideUrl = (campaignId: string) => `${base}/api/campaigns/${encodeURIComponent(campaignId)}/guide`;
  const send = (method: "PUT" | "DELETE", campaignId: string, chapterId: string, cookie?: string, body?: unknown) =>
    fetch(url(campaignId, chapterId), {
      method,
      headers: { "Content-Type": "application/json", ...(cookie ? { Cookie: cookie } : {}) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  const getGuide = async (campaignId: string) =>
    ((await (await fetch(guideUrl(campaignId), { headers: { Cookie: users.dm.cookie } })).json()) as {
      chapters: { chapterId: string; sections: Section[] }[];
    }).chapters;
  const newCampaign = (name: string, ids = ["ch-1", "ch-2"]) =>
    createTestCampaign(base, users.dm.cookie, {
      name,
      chapters: ids.map((id, order) => ({ id, title: id, order })),
    });
  const docs = async (campaignId: string) =>
    (await getDatabase()).collection("campaignGuides").find({ campaignId }).toArray();

  beforeAll(async () => {
    await connectToDatabase();
    base = process.env.TEST_BASE_URL!;
    const names = ["dm", "player", "invited", "declined", "removed", "outsider"];
    const registered = await Promise.all(names.map((n) => registerTestUser(base, `gw-${n}`)));
    names.forEach((n, i) => (users[n] = registered[i]));
    campaign = await newCampaign("Guide Write Campaign");
    await Promise.all([
      addCampaignMemberWithStatus(base, campaign.id, users.dm.cookie, users.player.userId, "active"),
      addCampaignMemberWithStatus(base, campaign.id, users.dm.cookie, users.invited.userId, "invited"),
      addCampaignMemberWithStatus(base, campaign.id, users.dm.cookie, users.declined.userId, "declined"),
      addCampaignMemberWithStatus(base, campaign.id, users.dm.cookie, users.removed.userId, "removed"),
    ]);
  }, 60000);

  afterAll(async () => {
    await closeDatabase();
  });

  it.each(["player", "invited", "declined", "removed", "outsider"])(
    "T20: %s gets 404 on PUT and DELETE and nothing is written",
    async (role) => {
      for (const method of ["PUT", "DELETE"] as const) {
        const res = await send(method, campaign.id, "ch-1", users[role].cookie, { sections: [sec("x", SECRET)] });
        expect(res.status).toBe(404);
        const raw = await res.text();
        expect(raw).not.toContain(SECRET);
        expect(JSON.parse(raw)).toEqual({ error: "Campaign not found" });
      }
      expect(await docs(campaign.id)).toHaveLength(0);
    },
  );

  it("T20: unauthenticated gets 401; unknown campaign gets 404", async () => {
    expect((await send("PUT", campaign.id, "ch-1", undefined, { sections: [sec("a")] })).status).toBe(401);
    expect((await send("DELETE", campaign.id, "ch-1")).status).toBe(401);
    const res = await send("PUT", randomUUID(), "ch-1", users.dm.cookie, { sections: [sec("a")] });
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "Campaign not found" });
  });

  it("T21: creates, round-trips and replaces in order; rejects bad input", async () => {
    const c = await newCampaign("Round Trip");
    const first = [sec("a"), sec("b", "second", "read-aloud"), sec("c")];
    const res = await send("PUT", c.id, "ch-1", users.dm.cookie, { sections: first });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ chapterId: "ch-1", sections: first });
    expect(await getGuide(c.id)).toEqual([{ chapterId: "ch-1", sections: first }]);

    const second = [sec("z"), sec("y")];
    expect((await send("PUT", c.id, "ch-1", users.dm.cookie, { sections: second })).status).toBe(200);
    expect(await getGuide(c.id)).toEqual([{ chapterId: "ch-1", sections: second }]);

    const unknown = await send("PUT", c.id, "nope", users.dm.cookie, { sections: second });
    expect(unknown.status).toBe(404);
    expect(await unknown.json()).toEqual({ error: "Chapter not found" });

    const bad = await send("PUT", c.id, "ch-1", users.dm.cookie, { sections: [{ id: "q", kind: "zzz", text: "x" }] });
    expect(bad.status).toBe(400);
    const malformed = await fetch(url(c.id, "ch-1"), {
      method: "PUT",
      headers: { "Content-Type": "application/json", Cookie: users.dm.cookie },
      body: "{nope",
    });
    expect(malformed.status).toBe(400);
    expect(await getGuide(c.id)).toEqual([{ chapterId: "ch-1", sections: second }]);
  });

  it("T22: parallel saves of two chapters both persist in one doc", async () => {
    for (let i = 0; i < 8; i++) {
      const c = await newCampaign(`Parallel ${i}`);
      const [r1, r2] = await Promise.all([
        send("PUT", c.id, "ch-1", users.dm.cookie, { sections: [sec("a1")] }),
        send("PUT", c.id, "ch-2", users.dm.cookie, { sections: [sec("a2")] }),
      ]);
      expect([r1.status, r2.status]).toEqual([200, 200]);
      const stored = await docs(c.id);
      expect(stored).toHaveLength(1);
      expect((await getGuide(c.id)).map((e) => e.chapterId).sort()).toEqual(["ch-1", "ch-2"]);
    }
  });

  it("T23: parallel same-chapter saves leave one of the payloads", async () => {
    const c = await newCampaign("Same Chapter");
    const p1 = [sec("p1", "one")];
    const p2 = [sec("p2", "two"), sec("p3", "three")];
    const rs = await Promise.all([
      send("PUT", c.id, "ch-1", users.dm.cookie, { sections: p1 }),
      send("PUT", c.id, "ch-1", users.dm.cookie, { sections: p2 }),
    ]);
    expect(rs.map((r) => r.status)).toEqual([200, 200]);
    const guide = await getGuide(c.id);
    expect(guide).toHaveLength(1);
    expect([p1, p2]).toContainEqual(guide[0].sections);
    expect(await docs(c.id)).toHaveLength(1);
  });

  it("T24: clearing leaves other chapters, repeats, and creates no doc", async () => {
    const empty = await newCampaign("No Doc");
    const noDoc = await send("DELETE", empty.id, "ch-1", users.dm.cookie);
    expect(noDoc.status).toBe(200);
    expect(await noDoc.json()).toEqual({ chapterId: "ch-1", sections: [] });
    expect(await docs(empty.id)).toHaveLength(0);

    const c = await newCampaign("Clear");
    await send("PUT", c.id, "ch-1", users.dm.cookie, { sections: [sec("a")] });
    await send("PUT", c.id, "ch-2", users.dm.cookie, { sections: [sec("b")] });
    const before = (await docs(c.id))[0].updatedAt as Date;
    await new Promise((r) => setTimeout(r, 15));
    for (const attempt of [() => send("DELETE", c.id, "ch-1", users.dm.cookie), () => send("PUT", c.id, "ch-1", users.dm.cookie, { sections: [] })]) {
      const res = await attempt();
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ chapterId: "ch-1", sections: [] });
    }
    expect(await getGuide(c.id)).toEqual([{ chapterId: "ch-2", sections: [sec("b")] }]);
    expect(((await docs(c.id))[0].updatedAt as Date).getTime()).toBeGreaterThan(before.getTime());
  });

  it("T25: orphan entries stay stored, are hidden, rejected on PUT, and purgeable", async () => {
    const c = await newCampaign("Orphans");
    await send("PUT", c.id, "ch-2", users.dm.cookie, { sections: [sec("o")] });
    const patch = await fetch(`${base}/api/campaigns/${encodeURIComponent(c.id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Cookie: users.dm.cookie },
      body: JSON.stringify({ chapters: [c.chapters[0]] }),
    });
    expect(patch.status).toBe(200);
    expect(((await docs(c.id))[0].chapters as { chapterId: string }[]).map((e) => e.chapterId)).toEqual(["ch-2"]);
    expect(await getGuide(c.id)).toEqual([]);
    const put = await send("PUT", c.id, "ch-2", users.dm.cookie, { sections: [sec("o")] });
    expect(put.status).toBe(404);
    expect(await put.json()).toEqual({ error: "Chapter not found" });
    expect((await send("DELETE", c.id, "ch-2", users.dm.cookie)).status).toBe(200);
    expect((await docs(c.id))[0].chapters).toEqual([]);
  });

  it("T26: guide content never appears in campaign GET, list, SSE, or after PATCH", async () => {
    const c = await newCampaign("No Leak");
    await send("PUT", c.id, "ch-1", users.dm.cookie, { sections: [sec("s", SECRET)] });
    const get = await fetch(`${base}/api/campaigns/${encodeURIComponent(c.id)}`, { headers: { Cookie: users.dm.cookie } });
    expect(await get.text()).not.toContain(SECRET);
    const list = await fetch(`${base}/api/campaigns`, { headers: { Cookie: users.dm.cookie } });
    expect(await list.text()).not.toContain(SECRET);

    const controller = new AbortController();
    const stream = await fetch(`${base}/api/campaigns/${encodeURIComponent(c.id)}/stream`, {
      headers: { Cookie: users.dm.cookie },
      signal: controller.signal,
    });
    expect(stream.status).toBe(200);
    const reader = stream.body!.getReader();
    const first = await Promise.race([
      reader.read(),
      new Promise<{ value?: Uint8Array }>((r) => setTimeout(() => r({}), 1500)),
    ]);
    expect(Buffer.from(first.value ?? []).toString()).not.toContain(SECRET);
    controller.abort();

    const patch = await fetch(`${base}/api/campaigns/${encodeURIComponent(c.id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Cookie: users.dm.cookie },
      body: JSON.stringify({ notes: "changed" }),
    });
    expect(patch.status).toBe(200);
    expect(await patch.text()).not.toContain(SECRET);
    expect(await getGuide(c.id)).toEqual([{ chapterId: "ch-1", sections: [sec("s", SECRET)] }]);
  });

  it("T27: timestamps are repo-owned", async () => {
    const c = await newCampaign("Timestamps");
    await send("PUT", c.id, "ch-1", users.dm.cookie, { sections: [sec("a")] });
    const [first] = await docs(c.id);
    expect((first.createdAt as Date).getTime()).toBe((first.updatedAt as Date).getTime());
    await new Promise((r) => setTimeout(r, 15));
    await send("PUT", c.id, "ch-2", users.dm.cookie, { sections: [sec("b")] });
    const [second] = await docs(c.id);
    expect((second.createdAt as Date).getTime()).toBe((first.createdAt as Date).getTime());
    expect((second.updatedAt as Date).getTime()).toBeGreaterThan((first.updatedAt as Date).getTime());
    await new Promise((r) => setTimeout(r, 15));
    await send("DELETE", c.id, "ch-2", users.dm.cookie);
    const [third] = await docs(c.id);
    expect((third.createdAt as Date).getTime()).toBe((first.createdAt as Date).getTime());
    expect((third.updatedAt as Date).getTime()).toBeGreaterThan((second.updatedAt as Date).getTime());
  });

  it("T28: a guide created by the template copy route is editable afterwards", async () => {
    const templateId = randomUUID();
    const now = new Date();
    const template: CampaignTemplate = {
      id: templateId,
      userId: GLOBAL_USER_ID,
      isGlobal: true,
      name: "Guide Write Copy Template",
      moduleName: "Synthetic",
      chapters: [
        { id: "tpl-1", title: "One", order: 0, sections: [{ id: "g1", kind: "read-aloud", text: "Gate." }] },
        { id: "tpl-2", title: "Two", order: 1 },
      ],
      createdAt: now,
      updatedAt: now,
    };
    await saveCampaignTemplate(template);
    try {
      const copyRes = await fetch(`${base}/api/campaigns/global/${encodeURIComponent(templateId)}/copy`, {
        method: "POST",
        headers: { Cookie: users.dm.cookie },
      });
      expect(copyRes.status).toBe(201);
      const copied = (await copyRes.json()) as Campaign;
      const [c1, c2] = copied.chapters;
      const added = [sec("n1", "added")];
      expect((await send("PUT", copied.id, c2.id, users.dm.cookie, { sections: added })).status).toBe(200);
      const replaced = [sec("n2", "replaced")];
      expect((await send("PUT", copied.id, c1.id, users.dm.cookie, { sections: replaced })).status).toBe(200);
      expect(await getGuide(copied.id)).toEqual([
        { chapterId: c1.id, sections: replaced },
        { chapterId: c2.id, sections: added },
      ]);
      expect(await docs(copied.id)).toHaveLength(1);
    } finally {
      await (await getDatabase()).collection("campaignTemplates").deleteMany({ id: templateId });
    }
  });
});
