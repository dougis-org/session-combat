import { fetchHelpArticle, loadHelpSearch } from "@/lib/components/help/helpData";
import * as search from "@/lib/help/search";

describe("helpData adapter", () => {
  const index = [{ slug: "a", title: "A", summary: "s", headings: [], keywords: [], roles: ["shared"], routes: [] }];
  afterEach(() => jest.restoreAllMocks());

  it("T24: fetches the index and constructs the search once across many loads", async () => {
    const fetchMock = jest.fn().mockResolvedValue({ ok: true, json: async () => index });
    global.fetch = fetchMock as unknown as typeof fetch;
    const spy = jest.spyOn(search, "createHelpSearch");
    const results = await Promise.all([loadHelpSearch(), loadHelpSearch(), loadHelpSearch()]);
    await loadHelpSearch();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(results[0]).toBe(results[2]);
  });

  it("fetchHelpArticle encodes each segment and returns null on failure", async () => {
    const fetchMock = jest.fn().mockResolvedValue({ ok: false, status: 404 });
    global.fetch = fetchMock as unknown as typeof fetch;
    expect(await fetchHelpArticle("dm/a b")).toBeNull();
    expect(fetchMock).toHaveBeenCalledWith("/api/help/articles/dm/a%20b");
    global.fetch = jest.fn().mockRejectedValue(new Error("x")) as unknown as typeof fetch;
    expect(await fetchHelpArticle("dm/a")).toBeNull();
  });
});
