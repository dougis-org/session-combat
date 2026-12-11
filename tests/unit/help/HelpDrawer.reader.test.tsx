import React from "react";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { configure, help, helpDataMock, helpDataMockFactory, INDEX, renderApp } from "./drawerHarness";

jest.mock("next/navigation", () => ({ usePathname: jest.fn() }));
jest.mock("@/lib/hooks/useAuth", () => ({ useAuth: jest.fn() }));
jest.mock("@/lib/hooks/useIsDM", () => ({ useIsDM: jest.fn() }));
jest.mock("@/lib/components/FeedbackModal", () => ({
  FeedbackModal: ({ isOpen }: { isOpen: boolean }) =>
    isOpen ? <div role="dialog" aria-modal="true" aria-label="Feedback">feedback</div> : null,
}));
jest.mock("@/lib/components/help/helpData", () => {
   
  return require("./drawerHarness").helpDataMockFactory();
});


const open = async (slug?: string, anchor?: string) => {
  act(() => help().openHelp(slug, anchor));
  await screen.findByRole("dialog", { name: "Help" });
};

describe("reader", () => {
  it("T9: deep link scrolls the anchor into view", async () => {
    const spy = jest.spyOn(Element.prototype, "scrollIntoView").mockImplementation(() => undefined);
    renderApp();
    await open("dm/running-combat", "concentration");
    await screen.findByText("Body");
    await waitFor(() => expect(spy).toHaveBeenCalled());
    const target = spy.mock.contexts.at(-1) as Element;
    expect(target.id).toBe("concentration");
    spy.mockRestore();
  });

  it("T10: Back restores the list with query and pill preserved", async () => {
    renderApp();
    await open();
    await screen.findByRole("searchbox");
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "combat" } });
    fireEvent.click(screen.getByRole("button", { name: "DM" }));
    fireEvent.click(await screen.findByRole("button", { name: /Running Combat/ }));
    await screen.findByText("Body");
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(await screen.findByRole("searchbox")).toHaveValue("combat");
    expect(screen.getByRole("button", { name: "DM" })).toHaveAttribute("aria-pressed", "true");
  });

  it("T11: full guide link targets /help/<slug>", async () => {
    renderApp();
    await open("dm/running-combat");
    const link = await screen.findByRole("link", { name: "Open full guide" });
    expect(link).toHaveAttribute("href", "/help/dm/running-combat");
  });

  it("T12: failed fetch shows fallback and Back, no scroll", async () => {
    const spy = jest.spyOn(Element.prototype, "scrollIntoView").mockImplementation(() => undefined);
    renderApp({ article: null });
    await open("nope/missing", "x");
    expect(await screen.findByText("Could not load this guide")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Back" })).toBeInTheDocument();
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  it("T26: reader HTML comes only from the fetch response", async () => {
    renderApp({
      article: { slug: "a/b", title: "T", html: "<p>FROM-ROUTE</p>", headings: [] },
    });
    await open("a/b", "<img src=x onerror=alert(1)>");
    expect(await screen.findByText("FROM-ROUTE")).toBeInTheDocument();
    expect(document.querySelector("img")).toBeNull();
  });
});
