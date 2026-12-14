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


describe("Shortcuts tab", () => {
  it("T15: lists Global, Combat and Chat groups", async () => {
    renderApp();
    act(() => help().openHelp());
    await screen.findByRole("dialog", { name: "Help" });
    fireEvent.click(screen.getByRole("tab", { name: "Shortcuts" }));
    for (const g of ["Global", "Combat", "Chat"]) {
      expect(screen.getByRole("heading", { name: g })).toBeInTheDocument();
    }
    const kbd = Array.from(document.querySelectorAll("kbd")).map((k) => k.textContent);
    expect(kbd).toEqual(expect.arrayContaining(["?", "Esc", "Enter", "Shift+Enter"]));
    const global = screen.getByRole("heading", { name: "Global" }).closest("section") as HTMLElement;
    expect(within(global).getByText("?")).toBeInTheDocument();
    expect(within(global).getByText("Esc")).toBeInTheDocument();
    const combat = screen.getByRole("heading", { name: "Combat" }).closest("section") as HTMLElement;
    expect(within(combat).getByText("Enter")).toBeInTheDocument();
    expect(within(combat).getByText("Shift+Enter")).toBeInTheDocument();
  });
});
