/** @jest-environment node */
import { getAllArticles } from "@/lib/help/registry";
import { HELP_TIPS, HELP_TOPIC_IDS, findTopicDrift } from "@/lib/help/topics";

describe("HELP_TOPIC_IDS", () => {
  it("T12: matches slugs on disk", () => {
    const onDisk = getAllArticles().map((a) => a.slug);
    expect(findTopicDrift(HELP_TOPIC_IDS, onDisk)).toEqual({
      missing: [],
      extra: [],
    });
    expect([...HELP_TOPIC_IDS].sort()).toEqual([...onDisk].sort());
  });

  it("T12: drift detection names the missing slug", () => {
    expect(findTopicDrift(["a/b"], ["a/b", "c/new-article"])).toEqual({
      missing: ["c/new-article"],
      extra: [],
    });
    expect(findTopicDrift(["a/b", "x/gone"], ["a/b"])).toEqual({
      missing: [],
      extra: ["x/gone"],
    });
  });
});

describe("HELP_TIPS", () => {
  it("matches titles, summaries and anchor tips in frontmatter on disk", () => {
    const expected = Object.fromEntries(
      getAllArticles().map((a) => [
        a.slug,
        { title: a.title, summary: a.summary, anchors: a.anchors ?? {} },
      ]),
    );
    expect(JSON.parse(JSON.stringify(HELP_TIPS))).toEqual(expected);
  });
});
