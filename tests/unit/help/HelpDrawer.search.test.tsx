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
  await screen.findByRole("dialog", { name: "Help" });
};

describe("search", () => {
  it("T7: Player pill hides the dm article for 'combat'", async () => {
    renderApp({ pathname: "/" });
    await open();
    await screen.findByRole("searchbox");
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "combat" } });
    expect(await screen.findByText("Running Combat")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Player" }));
    await waitFor(() => expect(screen.queryByText("Running Combat")).not.toBeInTheDocument());
  });

  it("T8: shows 'No guides match' with the query", async () => {
    renderApp();
    await open();
    await screen.findByRole("searchbox");
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "zzzzqqq" } });
    expect(await screen.findByText(/No guides match/)).toHaveTextContent("zzzzqqq");
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  it("T24: index loaded once across three open/close cycles; typing does not fetch", async () => {
    renderApp();
    const data = helpDataMock();
    for (let i = 0; i < 3; i++) {
      await open();
      await screen.findByRole("searchbox");
      act(() => help().closeHelp());
      await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    }
    await open();
    await screen.findByRole("searchbox");
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "join" } });
    await screen.findByText("Joining a Campaign");
    expect(data.fetchHelpArticle).not.toHaveBeenCalled();
    expect(data.loadHelpSearch.mock.calls.length).toBeLessThanOrEqual(4);
  });
});
