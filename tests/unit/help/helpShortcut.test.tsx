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


const press = (init: KeyboardEventInit, target: Element | Document = document.body) => {
  const ev = new KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init });
  act(() => {
    target.dispatchEvent(ev);
  });
  return ev;
};

describe("global ? shortcut", () => {
  it("T18: ? and Shift+? on body open the drawer", async () => {
    renderApp();
    press({ key: "?" });
    expect(await screen.findByRole("dialog", { name: "Help" })).toBeInTheDocument();
    act(() => help().closeHelp());
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    press({ key: "?", shiftKey: true });
    expect(await screen.findByRole("dialog", { name: "Help" })).toBeInTheDocument();
  });

  it.each([
    ["input", "<input id='t'>"],
    ["textarea", "<textarea id='t'></textarea>"],
    ["select", "<select id='t'></select>"],
    ["contenteditable", "<div id='t' contenteditable='true'></div>"],
    ["contenteditable descendant", "<div contenteditable='true'><span id='t'></span></div>"],
  ])("T19: ignored in %s and not prevented", (_n, html) => {
    renderApp();
    const host = document.createElement("div");
    host.innerHTML = html;
    document.body.appendChild(host);
    const ev = press({ key: "?" }, host.querySelector("#t") as Element);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(ev.defaultPrevented).toBe(false);
    host.remove();
  });

  it("T20: ignored while another modal is open and with Ctrl/Meta/Alt", () => {
    renderApp();
    const modal = document.createElement("div");
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    document.body.appendChild(modal);
    press({ key: "?" });
    expect(screen.queryByRole("dialog", { name: "Help" })).not.toBeInTheDocument();
    modal.remove();
    for (const mod of ["ctrlKey", "metaKey", "altKey"]) {
      press({ key: "?", [mod]: true });
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    }
  });

  it("T27: ? with the drawer open leaves query and reader state unchanged", async () => {
    renderApp();
    act(() => help().openHelp());
    await screen.findByRole("searchbox");
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "join" } });
    (screen.getByRole("searchbox") as HTMLElement).blur();
    press({ key: "?" });
    expect(screen.getByRole("dialog", { name: "Help" })).toBeInTheDocument();
    expect(screen.getByRole("searchbox")).toHaveValue("join");
  });

  it("T25: unmount removes the document keydown listener", () => {
    const add = jest.spyOn(document, "addEventListener");
    const remove = jest.spyOn(document, "removeEventListener");
    const { unmount } = renderApp();
    const added = add.mock.calls.filter((c) => c[0] === "keydown").map((c) => c[1]);
    expect(added.length).toBeGreaterThan(0);
    unmount();
    const removed = remove.mock.calls.filter((c) => c[0] === "keydown").map((c) => c[1]);
    for (const fn of added) expect(removed).toContain(fn);
    press({ key: "?" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    add.mockRestore();
    remove.mockRestore();
  });
});
