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


describe("HelpDrawer shell", () => {
  it("T23: panel is a titled aria-modal dialog with responsive width classes", async () => {
    renderApp();
    act(() => help().openHelp());
    const dialog = await screen.findByRole("dialog", { name: "Help" });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog.className).toContain("w-full");
    expect(dialog.className).toContain("sm:w-[420px]");
  });

  it("T21: Tab wraps inside the drawer and focus returns to the trigger on close", async () => {
    const user = userEvent.setup();
    renderApp();
    const trigger = screen.getByRole("button", { name: "trigger" });
    trigger.focus();
    act(() => help().openHelp());
    const dialog = await screen.findByRole("dialog", { name: "Help" });
    for (let i = 0; i < 25; i++) {
      await user.tab();
      expect(dialog.contains(document.activeElement)).toBe(true);
    }
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it("T30: programmatic open restores focus to the previously focused element", async () => {
    renderApp();
    const trigger = screen.getByRole("button", { name: "trigger" });
    trigger.focus();
    act(() => help().openHelp());
    await screen.findByRole("dialog", { name: "Help" });
    act(() => help().closeHelp());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("T30: falls back to body when the prior element was removed", async () => {
    const { unmount } = renderApp();
    const stray = document.createElement("button");
    document.body.appendChild(stray);
    stray.focus();
    act(() => help().openHelp());
    await screen.findByRole("dialog", { name: "Help" });
    stray.remove();
    act(() => help().closeHelp());
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(document.activeElement).toBe(document.body);
    unmount();
  });

  it("T22: Escape closes only the drawer and is defaultPrevented for the chat dock", async () => {
    renderApp();
    const dockCollapse = jest.fn();
    const dock = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) dockCollapse();
    };
    document.addEventListener("keydown", dock);
    act(() => help().openHelp());
    await screen.findByRole("dialog", { name: "Help" });
    const ev = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true });
    act(() => {
      document.body.dispatchEvent(ev);
    });
    document.removeEventListener("keydown", dock);
    expect(ev.defaultPrevented).toBe(true);
    expect(dockCollapse).not.toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});

describe("HelpDrawer tabs", () => {
  it("uses roving tabindex, arrow keys and tab/tabpanel association", async () => {
    const user = userEvent.setup();
    renderApp();
    act(() => help().openHelp());
    const guides = await screen.findByRole("tab", { name: "Guides" });
    const shortcuts = screen.getByRole("tab", { name: "Shortcuts" });
    expect(guides).toHaveAttribute("tabindex", "0");
    expect(shortcuts).toHaveAttribute("tabindex", "-1");
    guides.focus();
    await user.keyboard("{ArrowRight}");
    expect(shortcuts).toHaveAttribute("aria-selected", "true");
    expect(shortcuts).toHaveFocus();
    const panel = screen.getByRole("tabpanel");
    expect(panel).toHaveAttribute("aria-labelledby", shortcuts.id);
    expect(shortcuts).toHaveAttribute("aria-controls", panel.id);
    await user.keyboard("{Home}");
    expect(guides).toHaveFocus();
  });
});
