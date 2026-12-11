import React from "react";
import fs from "fs";
import path from "path";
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

const layoutSource = fs.readFileSync(
  path.join(process.cwd(), "app/help/layout.tsx"),
  "utf8",
);

describe("help layout", () => {
  it("T6 puts the sidebar in a disclosure and does not use ProtectedRoute", () => {
    const { container } = render(
      <HelpLayout>
        <p>child</p>
      </HelpLayout>,
    );
    const details = container.querySelector("details");
    expect(details).not.toBeNull();
    expect(details).toHaveClass("lg:hidden");
    expect(details?.querySelector("nav")).not.toBeNull();
    expect(details?.textContent).toContain("DM Quickstart");
    expect(layoutSource).not.toMatch(/ProtectedRoute/);
    expect(screen.getByRole("main")).toHaveTextContent("child");
  });

  it("does not list admin-only articles", () => {
    render(
      <HelpLayout>
        <p>child</p>
      </HelpLayout>,
    );
    expect(screen.queryByText("Admin Secret")).toBeNull();
  });

  it("T7 shows a persistent sidebar column at lg", () => {
    const { container } = render(
      <HelpLayout>
        <p>child</p>
      </HelpLayout>,
    );
    const desktop = container.querySelector("div.hidden.lg\\:block");
    expect(desktop).not.toBeNull();
    expect(desktop?.querySelector("nav")).not.toBeNull();
  });
});
