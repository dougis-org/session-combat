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

const setup = (over: Partial<{ items: HelpNavItem[] }> = {}) => {
  const list = over.items ?? items;
  return render(<HelpLanding items={list} searchIndex={list.map((i) => entry(i))} />);
};
const search = () => screen.getByRole("searchbox", { name: /search help/i });

describe("HelpLanding", () => {
  it("T15 renders four labelled browse sections", () => {
    setup();
    for (const label of ["Workflows", "Feature Reference", "Quick Reference", "Troubleshooting"]) {
      expect(screen.getByRole("heading", { name: label })).toBeInTheDocument();
    }
  });

  it("T8 ranks title matches first and links to /help/<slug>", () => {
    setup();
    fireEvent.change(search(), { target: { value: "concentration" } });
    const links = within(screen.getByRole("list", { name: "Search results" })).getAllByRole("link");
    expect(links[0]).toHaveAttribute("href", "/help/ref/concentration");
    expect(screen.queryByRole("heading", { name: "Workflows" })).toBeNull();
  });

  it("T9 shows a no-results message and hides browse", () => {
    setup();
    fireEvent.change(search(), { target: { value: "zzzzqqqq" } });
    expect(screen.getByText(/No articles match/)).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Workflows" })).toBeNull();
  });

  it("T10 clearing the query restores browse and cards", () => {
    setup();
    fireEvent.change(search(), { target: { value: "concentration" } });
    fireEvent.change(search(), { target: { value: "" } });
    expect(screen.getByRole("heading", { name: "Workflows" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^DM Quickstart$/ })).toBeInTheDocument();
  });

  it("T11 role switcher filters browse sections", () => {
    setup();
    fireEvent.click(screen.getByRole("button", { name: "Player" }));
    expect(screen.queryByText("Spell Notes for DMs")).toBeNull();
    expect(screen.getByText("Concentration Rules")).toBeInTheDocument();
  });

  it("T11 role switcher filters search results", () => {
    setup();
    fireEvent.click(screen.getByRole("button", { name: "Player" }));
    fireEvent.change(search(), { target: { value: "notes" } });
    expect(screen.queryByText("Spell Notes for DMs")).toBeNull();
  });

  it("T12 exposes aria-pressed state", () => {
    setup();
    const all = screen.getByRole("button", { name: "All" });
    const dm = screen.getByRole("button", { name: "Dungeon Master" });
    expect(all).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(dm);
    expect(dm).toHaveAttribute("aria-pressed", "true");
    expect(all).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("button", { name: "Player" })).toHaveAttribute("aria-pressed", "false");
  });

  it("T13 quickstart cards link to the quickstart articles", () => {
    setup();
    expect(screen.getByRole("link", { name: /^DM Quickstart$/ })).toHaveAttribute("href", "/help/dm/quickstart");
    expect(screen.getByRole("link", { name: /^Player Quickstart$/ })).toHaveAttribute("href", "/help/player/quickstart");
  });

  it("T14 omits a quickstart card whose article is missing", () => {
    setup({ items: items.filter((i) => i.slug !== "player/quickstart") });
    expect(screen.getByRole("link", { name: /^DM Quickstart$/ })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /^Player Quickstart$/ })).toBeNull();
  });

  it("T2 hides empty sections", () => {
    setup({ items: items.filter((i) => i.kind !== "troubleshooting") });
    expect(screen.queryByRole("heading", { name: "Troubleshooting" })).toBeNull();
  });

  it("T37 search is labelled, buttons focusable, results in DOM order", () => {
    setup();
    expect(search()).toHaveAccessibleName(/search help/i);
    for (const b of screen.getAllByRole("button")) {
      b.focus();
      expect(b).toHaveFocus();
    }
    fireEvent.change(search(), { target: { value: "guide" } });
    const links = within(screen.getByRole("list", { name: "Search results" })).getAllByRole("link");
    expect(links.length).toBeGreaterThan(1);
  });

  it("T38 never shows admin-only articles passed by mistake", () => {
    const withAdmin = [
      ...items,
      nav({ slug: "admin/secret", title: "Admin Secret", roles: ["admin"] }),
      nav({ slug: "dm/mixed", title: "Mixed Role Article", roles: ["dm", "admin"] }),
    ];
    setup({ items: withAdmin });
    expect(screen.queryByText("Admin Secret")).toBeNull();
    expect(screen.getByText("Mixed Role Article")).toBeInTheDocument();
    fireEvent.change(search(), { target: { value: "Admin Secret" } });
    expect(screen.queryByRole("link", { name: "Admin Secret" })).toBeNull();
  });

  it("has no emoji in chrome", () => {
    const { container } = setup();
    expect(container.textContent).not.toMatch(EMOJI);
  });

  it("filters quickstart cards by the selected role", () => {
    setup();
    expect(screen.getByRole("link", { name: "DM Quickstart" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Player Quickstart" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Player" }));
    expect(screen.queryByRole("link", { name: "DM Quickstart" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Player Quickstart" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Dungeon Master" }));
    expect(screen.getByRole("link", { name: "DM Quickstart" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Player Quickstart" })).not.toBeInTheDocument();
  });
});
