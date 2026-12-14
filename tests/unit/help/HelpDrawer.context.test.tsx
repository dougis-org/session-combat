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


const open = async () => {
  act(() => help().openHelp());
  return screen.findByRole("dialog", { name: "Help" });
};
const pill = (name: string) => screen.getByRole("button", { name });

describe("For This Page and role pill", () => {
  it("T4: lists resolver articles in order", async () => {
    renderApp({ pathname: "/campaigns/c1/combat" });
    helpDataMock().resolveContextualHelp.mockReturnValue({
      primary: INDEX[0],
      secondary: [INDEX[2]],
    });
    await open();
    const heading = await screen.findByRole("heading", { name: "For This Page" });
    const section = heading.closest("section") as HTMLElement;
    const items = within(section).getAllByRole("button").map((b) => b.textContent);
    expect(items[0]).toContain("Running Combat");
    expect(items[1]).toContain("Overview");
  });

  it("T5: hides the section when the resolver returns nothing", async () => {
    renderApp({ pathname: "/nowhere" });
    helpDataMock().resolveContextualHelp.mockReturnValue({ primary: null, secondary: [] });
    await open();
    await screen.findByText("Overview");
    expect(screen.queryByRole("heading", { name: "For This Page" })).not.toBeInTheDocument();
  });

  it("passes viewer role flags to the resolver", async () => {
    renderApp({ pathname: "/campaigns/c1/combat", isDM: true, isAdmin: true });
    await open();
    await waitFor(() =>
      expect(helpDataMock().resolveContextualHelp).toHaveBeenCalledWith(
        "/campaigns/c1/combat",
        { isDM: true, isAdmin: true },
        expect.any(Array),
      ),
    );
  });

  it.each([
    ["/campaigns/c1/combat", true, "DM"],
    ["/campaigns/c1/combat", false, "Player"],
    ["/combat", false, "All"],
  ])("T6: %s isDM=%s defaults to %s pill", async (pathname, isDM, expected) => {
    renderApp({ pathname, isDM });
    await open();
    await waitFor(() => expect(pill(expected)).toHaveAttribute("aria-pressed", "true"));
    for (const other of ["All", "DM", "Player"].filter((n) => n !== expected)) {
      expect(pill(other)).toHaveAttribute("aria-pressed", "false");
    }
  });

  it("T6: does not call useIsDM off campaign paths", async () => {
    renderApp({ pathname: "/combat" });
    await open();
    await screen.findByText("Overview");
    const dm = jest.requireMock("@/lib/hooks/useIsDM").useIsDM as jest.Mock;
    expect(dm).not.toHaveBeenCalled();
  });
});
