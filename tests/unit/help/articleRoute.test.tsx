import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

const notFound = jest.fn(() => {
  throw new Error("NEXT_NOT_FOUND");
});
jest.mock("next/navigation", () => ({
  notFound: () => notFound(),
  usePathname: () => "/help/dm/b",
}));
const mockAuthUse = jest.fn();
jest.mock("@/lib/components/ProtectedRoute", () => ({
  ProtectedRoute: (props: { children: React.ReactNode }) => {
    mockAuthUse();
    return props.children;
  },
}));
jest.mock("@/lib/hooks/useAuth", () => ({
  useAuth: () => {
    mockAuthUse();
    return {};
  },
}));
jest.mock("@/lib/components/FeedbackModal", () => ({
  FeedbackModal: () => null,
}));

const base = {
  summary: "A summary that is long enough.",
  related: [] as string[],
  order: 0,
  body: "",
  filePath: "",
  headings: [] as { id: string; text: string; depth: number }[],
};
const articles = [
  { ...base, slug: "dm/a", title: "Step A", roles: ["dm"], kind: "workflow", order: 1, html: "<p>a</p>" },
  {
    ...base,
    slug: "dm/b",
    title: "Step B",
    summary: "Summary for step B article.",
    roles: ["dm", "admin"],
    kind: "workflow",
    order: 2,
    html: '<h2 id="setup">Setup</h2><p>body b</p>',
    headings: [{ id: "setup", text: "Setup", depth: 2 }],
    related: ["dm/a", "ghost"],
  },
  { ...base, slug: "dm/c", title: "Step C", roles: ["dm"], kind: "workflow", order: 3, html: "<p>c</p>" },
  { ...base, slug: "admin/secret", title: "Secret", roles: ["admin"], kind: "reference", html: "<p>s</p>" },
];
jest.mock("@/lib/help/registry", () => ({
  getAllArticles: () => articles,
  getArticleBySlug: (s: string) => articles.find((a) => a.slug === s),
}));

import ArticlePage, {
  dynamicParams,
  generateMetadata,
  generateStaticParams,
} from "@/app/help/[...slug]/page";

const params = (slug: string[]) => ({ params: Promise.resolve({ slug }) });

describe("help article route", () => {
  it("T26/T39 static params cover public articles only", () => {
    const out = generateStaticParams();
    expect(out.map((p) => p.slug.join("/")).sort()).toEqual(["dm/a", "dm/b", "dm/c"]);
    expect(dynamicParams).toBe(false);
  });

  it("T27 metadata derives from the article", async () => {
    const md = await generateMetadata(params(["dm", "b"]));
    expect(String(md.title)).toContain("Step B");
    expect(md.description).toBe("Summary for step B article.");
  });

  it.each([["nope"], ["admin", "secret"]])("T28/T39 %s calls notFound", async (...slug) => {
    await expect(ArticlePage(params(slug))).rejects.toThrow("NEXT_NOT_FOUND");
    expect(notFound).toHaveBeenCalled();
  });

  it("T29 renders title, badges, toc, stepper, related, feedback without auth", async () => {
    render(await ArticlePage(params(["dm", "b"])));
    expect(screen.getByRole("heading", { level: 1, name: "Step B" })).toBeInTheDocument();
    expect(screen.getByText("DM")).toBeInTheDocument();
    expect(screen.getAllByRole("navigation", { name: "On this page" })).toHaveLength(2);
    expect(screen.getByRole("link", { name: /Previous/ })).toHaveAttribute("href", "/help/dm/a");
    expect(screen.getByRole("link", { name: /Next/ })).toHaveAttribute("href", "/help/dm/c");
    expect(screen.getByRole("link", { name: "Step A" })).toBeInTheDocument();
    expect(screen.getByText("body b")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Still stuck? Send Feedback" })).toBeInTheDocument();
    expect(mockAuthUse).not.toHaveBeenCalled();
  });
});
