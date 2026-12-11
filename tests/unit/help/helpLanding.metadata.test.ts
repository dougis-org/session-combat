import { generateMetadata } from "@/app/help/page";

describe("help landing metadata", () => {
  it("T36 has a title containing Help and a non-empty description", () => {
    const md = generateMetadata();
    expect(String(md.title)).toContain("Help");
    expect(String(md.description)).not.toBe("");
  });
});
