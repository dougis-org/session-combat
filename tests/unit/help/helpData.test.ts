import { loadHelpSearch } from "@/lib/components/help/helpData";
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

  it("retries the index fetch after a rejection", async () => {
    jest.resetModules();
    const fresh = await import("@/lib/components/help/helpData");
    const fetchMock = jest
      .fn()
      .mockRejectedValueOnce(new Error("down"))
      .mockResolvedValueOnce({ ok: true, json: async () => index });
    global.fetch = fetchMock as unknown as typeof fetch;
    await expect(fresh.loadHelpSearch()).rejects.toThrow("down");
    const data = await fresh.loadHelpSearch();
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(data.index).toEqual(index);
  });
});
