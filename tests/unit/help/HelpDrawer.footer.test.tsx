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


describe("footer", () => {
  it("T16: footer with both actions sits outside the scroll region in the reader", async () => {
    renderApp();
    act(() => help().openHelp("dm/running-combat"));
    await screen.findByText("Body");
    const scroll = screen.getByTestId("help-scroll-region");
    const footer = screen.getByTestId("help-footer");
    expect(scroll.contains(footer)).toBe(false);
    expect(within(footer).getByRole("link", { name: "Open Help Center" })).toHaveAttribute("href", "/help");
    expect(within(footer).getByRole("button", { name: "Send Feedback / Report Bug" })).toBeInTheDocument();
  });

  it("T17: feedback closes the drawer and opens FeedbackModal", async () => {
    renderApp();
    act(() => help().openHelp());
    await screen.findByRole("dialog", { name: "Help" });
    fireEvent.click(screen.getByRole("button", { name: "Send Feedback / Report Bug" }));
    expect(await screen.findByRole("dialog", { name: "Feedback" })).toBeInTheDocument();
    expect(screen.queryByRole("dialog", { name: "Help" })).not.toBeInTheDocument();
  });

  it("T29: unavailable Help Center renders aria-disabled controls without href", async () => {
    renderApp({ helpCenter: false });
    act(() => help().openHelp("dm/running-combat"));
    await screen.findByText("Body");
    for (const name of ["Open Help Center", "Open full guide"]) {
      const el = screen.getByText(name).closest("[aria-disabled]") as HTMLElement;
      expect(el).toHaveAttribute("aria-disabled", "true");
      expect(el).not.toHaveAttribute("href");
    }
    expect(screen.queryByRole("link", { name: /Open/ })).not.toBeInTheDocument();
  });
});
