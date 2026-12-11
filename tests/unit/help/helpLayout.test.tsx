import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import HelpLayout from "@/app/help/layout";

jest.mock("next/navigation", () => ({ usePathname: () => "/help" }));
jest.mock("@/lib/help/registry", () => ({
  getAllArticles: () => [
    {
      slug: "dm/quickstart",
      title: "DM Quickstart",
      summary: "A summary that is long enough.",
      roles: ["dm"],
      kind: "workflow",
      order: 0,
      related: [],
    },
    {
      slug: "admin/secret",
      title: "Admin Secret",
      summary: "A summary that is long enough.",
      roles: ["admin"],
      kind: "reference",
      order: 0,
      related: [],
    },
  ],
}));

const mockProtectedRoute = jest.fn();
jest.mock("@/lib/components/ProtectedRoute", () => ({
  ProtectedRoute: (props: { children: React.ReactNode }) => {
    mockProtectedRoute();
    return props.children;
  },
}));

describe("help layout", () => {
  it("T6/T7 disclosure below lg, persistent sidebar at lg, public, no admin", () => {
    const { container } = render(
      <HelpLayout>
        <p>child</p>
      </HelpLayout>,
    );
    const details = container.querySelector("details");
    expect(details).toHaveClass("lg:hidden");
    expect(details?.querySelector("nav")).not.toBeNull();
    expect(details?.textContent).toContain("DM Quickstart");
    expect(container.querySelector("div.hidden.lg\\:block nav")).not.toBeNull();
    expect(screen.queryByText("Admin Secret")).toBeNull();
    expect(mockProtectedRoute).not.toHaveBeenCalled();
    expect(screen.getByRole("main")).toHaveTextContent("child");
  });
});
