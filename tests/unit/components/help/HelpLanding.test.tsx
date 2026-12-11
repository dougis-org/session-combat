import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import { HelpLanding } from "@/lib/components/help/HelpLanding";
import type { HelpNavItem } from "@/lib/help/navigation";
import type { HelpSearchEntry } from "@/lib/help/types";

const EMOJI = /\p{Extended_Pictographic}/u;

function nav(over: Partial<HelpNavItem> & { slug: string }): HelpNavItem {
  return {
    title: over.slug,
    summary: "A summary that is long enough.",
    roles: ["shared"],
    kind: "reference",
    order: 0,
    related: [],
    ...over,
  };
}

function entry(n: HelpNavItem, extra: Partial<HelpSearchEntry> = {}) {
  return {
    slug: n.slug,
    title: n.title,
    summary: n.summary,
    headings: [],
    keywords: [],
    roles: n.roles,
    routes: [],
    ...extra,
  } as HelpSearchEntry;
}

const items: HelpNavItem[] = [
  nav({ slug: "dm/quickstart", title: "DM Quickstart Guide", roles: ["dm"], kind: "workflow" }),
  nav({ slug: "player/quickstart", title: "Player Quickstart Guide", roles: ["player"], kind: "workflow" }),
  nav({ slug: "ref/concentration", title: "Concentration Rules", roles: ["shared"], kind: "reference" }),
  nav({ slug: "ref/dm-notes", title: "Spell Notes for DMs", roles: ["dm"], kind: "reference", summary: "Mentions concentration in passing here." }),
  nav({ slug: "quick/dice", title: "Dice Cheatsheet", roles: ["shared"], kind: "quick-ref" }),
  nav({ slug: "trouble/login", title: "Login Problems", roles: ["shared"], kind: "troubleshooting" }),
];

const setup = (list: HelpNavItem[] = items) =>
  render(<HelpLanding items={list} searchIndex={list.map((i) => entry(i))} />);
const search = () => screen.getByRole("searchbox", { name: /search help/i });
const type = (value: string) =>
  fireEvent.change(search(), { target: { value } });
const heading = (name: string) => screen.queryByRole("heading", { name });
const pick = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

describe("HelpLanding", () => {
  it("T15/T13/T2 renders labelled sections, quickstart cards; hides empty sections", () => {
    const { container } = setup(items.filter((i) => i.kind !== "troubleshooting"));
    expect(["Workflows", "Feature Reference", "Quick Reference"].map(heading)).not.toContain(null);
    expect(heading("Troubleshooting")).toBeNull();
    expect(screen.getByRole("link", { name: /^DM Quickstart$/ })).toHaveAttribute("href", "/help/dm/quickstart");
    expect(screen.getByRole("link", { name: /^Player Quickstart$/ })).toHaveAttribute("href", "/help/player/quickstart");
    expect(container.textContent).not.toMatch(EMOJI);
  });

  it("T14 omits a quickstart card whose article is missing", () => {
    setup(items.filter((i) => i.slug !== "player/quickstart"));
    expect(screen.queryByRole("link", { name: /^Player Quickstart$/ })).toBeNull();
  });

  it("T8/T9/T10/T37 search ranks, reports no results, and restores browse", () => {
    setup();
    type("concentration");
    const list = screen.getByRole("list", { name: "Search results" });
    expect(within(list).getAllByRole("link")[0]).toHaveAttribute("href", "/help/ref/concentration");
    expect(heading("Workflows")).toBeNull();
    type("zzzzqqqq");
    expect(screen.getByText(/No articles match/)).toBeInTheDocument();
    type("");
    expect(heading("Workflows")).not.toBeNull();
  });

  it("T11/T12 role switcher filters browse and search and exposes aria-pressed", () => {
    setup();
    pick("Player");
    expect(screen.getByRole("button", { name: "Player" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.queryByText("Spell Notes for DMs")).toBeNull();
    expect(screen.getByText("Concentration Rules")).toBeInTheDocument();
    type("notes");
    expect(screen.queryByText("Spell Notes for DMs")).toBeNull();
  });

  it("T38 never shows admin-only articles; mixed-role stay", () => {
    setup([
      ...items,
      nav({ slug: "admin/secret", title: "Admin Secret", roles: ["admin"] }),
      nav({ slug: "dm/mixed", title: "Mixed Role Article", roles: ["dm", "admin"] }),
    ]);
    expect(screen.queryByText("Admin Secret")).toBeNull();
    expect(screen.getByText("Mixed Role Article")).toBeInTheDocument();
    type("Admin Secret");
    expect(screen.queryByRole("link", { name: "Admin Secret" })).toBeNull();
  });
});
