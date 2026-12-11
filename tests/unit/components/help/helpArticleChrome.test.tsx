import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { HelpSidebar } from "@/lib/components/help/HelpSidebar";
import { HelpToc } from "@/lib/components/help/HelpToc";
import { RoleBadge } from "@/lib/components/help/RoleBadge";
import { WorkflowStepper } from "@/lib/components/help/WorkflowStepper";
import { RelatedGuides } from "@/lib/components/help/RelatedGuides";
import { FeedbackTrigger } from "@/lib/components/help/FeedbackTrigger";
import { buildSidebar, type HelpNavItem } from "@/lib/help/navigation";

let mockPathname = "/help/dm/quickstart";
jest.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
}));

jest.mock("@/lib/components/FeedbackModal", () => ({
  FeedbackModal: ({
    isOpen,
    onClose,
  }: {
    isOpen: boolean;
    onClose: () => void;
  }) =>
    isOpen ? (
      <div role="dialog" aria-label="Feedback">
        <button onClick={onClose}>Close feedback</button>
      </div>
    ) : null,
}));

const EMOJI = /\p{Extended_Pictographic}/u;

function item(over: Partial<HelpNavItem> & { slug: string }): HelpNavItem {
  return {
    title: `Title ${over.slug}`,
    summary: "A summary that is long enough.",
    roles: ["shared"],
    kind: "reference",
    order: 0,
    related: [],
    ...over,
  };
}

const items: HelpNavItem[] = [
  item({ slug: "dm/quickstart", kind: "workflow" }),
  item({ slug: "player/quickstart", kind: "workflow" }),
  item({ slug: "ref/dice", kind: "reference" }),
];

describe("HelpSidebar", () => {
  beforeEach(() => {
    mockPathname = "/help/dm/quickstart";
  });

  it("T16 groups non-empty kinds with links", () => {
    render(<HelpSidebar groups={buildSidebar(items)} />);
    expect(screen.getByText("Workflows")).toBeInTheDocument();
    expect(screen.getByText("Feature Reference")).toBeInTheDocument();
    expect(screen.queryByText("Troubleshooting")).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Title ref/dice" }),
    ).toHaveAttribute("href", "/help/ref/dice");
  });

  it("T17 marks only the current entry aria-current=page", () => {
    render(<HelpSidebar groups={buildSidebar(items)} />);
    const current = screen
      .getAllByRole("link")
      .filter((l) => l.getAttribute("aria-current") === "page");
    expect(current).toHaveLength(1);
    expect(current[0]).toHaveAttribute("href", "/help/dm/quickstart");
  });

  it("T25 is a named nav landmark with no emoji", () => {
    const { container } = render(
      <HelpSidebar groups={buildSidebar(items)} />,
    );
    expect(
      screen.getByRole("navigation", { name: "Help articles" }),
    ).toBeInTheDocument();
    expect(container.textContent).not.toMatch(EMOJI);
  });
});

describe("HelpToc", () => {
  const headings = [
    { id: "setup", text: "Setup", depth: 2 },
    { id: "shortcuts", text: "Shortcuts", depth: 3 },
    { id: "deep", text: "Too deep", depth: 4 },
  ];

  it("T18 links to heading anchors (levels 2-3 only)", () => {
    render(<HelpToc headings={headings} />);
    expect(screen.getByRole("link", { name: "Setup" })).toHaveAttribute(
      "href",
      "#setup",
    );
    expect(screen.getByRole("link", { name: "Shortcuts" })).toHaveAttribute(
      "href",
      "#shortcuts",
    );
    expect(screen.queryByText("Too deep")).not.toBeInTheDocument();
  });

  it("T25 is a distinctly named nav landmark", () => {
    render(<HelpToc headings={headings} />);
    expect(
      screen.getByRole("navigation", { name: "On this page" }),
    ).toBeInTheDocument();
    expect(screen.getByText("On This Page")).toBeInTheDocument();
  });

  it("T19 renders nothing without h2/h3", () => {
    const { container } = render(
      <HelpToc headings={[{ id: "x", text: "X", depth: 4 }]} />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});

describe("RoleBadge", () => {
  it("T20 shows DM and Admin badges, no Player", () => {
    render(<RoleBadge roles={["dm", "admin"]} />);
    expect(screen.getByText("DM")).toBeInTheDocument();
    expect(screen.getByText("Admin")).toBeInTheDocument();
    expect(screen.queryByText("Player")).not.toBeInTheDocument();
  });

  it("T21 renders nothing for shared", () => {
    const { container } = render(<RoleBadge roles={["shared"]} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("WorkflowStepper", () => {
  it("T22 renders Previous and Next links", () => {
    render(
      <WorkflowStepper
        prev={item({ slug: "dm/a" })}
        next={item({ slug: "dm/c" })}
      />,
    );
    expect(screen.getByRole("link", { name: /Previous/ })).toHaveAttribute(
      "href",
      "/help/dm/a",
    );
    expect(screen.getByRole("link", { name: /Next/ })).toHaveAttribute(
      "href",
      "/help/dm/c",
    );
  });

  it("T22 omits Previous at the start and renders nothing with no neighbors", () => {
    const { container, rerender } = render(
      <WorkflowStepper next={item({ slug: "dm/c" })} />,
    );
    expect(screen.queryByRole("link", { name: /Previous/ })).toBeNull();
    rerender(<WorkflowStepper />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("RelatedGuides", () => {
  it("T23 lists provided articles", () => {
    render(<RelatedGuides articles={[item({ slug: "ref/dice" })]} />);
    expect(screen.getByText("Related Guides")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Title ref/dice" }),
    ).toHaveAttribute("href", "/help/ref/dice");
  });

  it("T23 renders nothing when empty", () => {
    const { container } = render(<RelatedGuides articles={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("FeedbackTrigger", () => {
  it("T24 opens the modal and restores focus on close", () => {
    render(<FeedbackTrigger />);
    const trigger = screen.getByRole("button", {
      name: "Still stuck? Send Feedback",
    });
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(trigger);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Close feedback"));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(trigger).toHaveFocus();
  });
});
