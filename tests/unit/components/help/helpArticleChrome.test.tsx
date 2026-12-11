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

const link = (name: string | RegExp) => screen.getByRole("link", { name });

describe("HelpSidebar", () => {
  it("T16/T17/T25 groups kinds, marks current page, named landmark, no emoji", () => {
    mockPathname = "/help/dm/quickstart";
    const { container } = render(<HelpSidebar groups={buildSidebar(items)} />);
    expect(screen.getByText("Workflows")).toBeInTheDocument();
    expect(screen.queryByText("Troubleshooting")).not.toBeInTheDocument();
    expect(link("Title ref/dice")).toHaveAttribute("href", "/help/ref/dice");
    const current = screen.getAllByRole("link", { current: "page" });
    expect(current).toHaveLength(1);
    expect(current[0]).toHaveAttribute("href", "/help/dm/quickstart");
    expect(screen.getByRole("navigation", { name: "Help articles" })).toBeInTheDocument();
    expect(container.textContent).not.toMatch(EMOJI);
  });
});

describe("HelpToc", () => {
  const headings = [
    { id: "setup", text: "Setup", depth: 2 },
    { id: "shortcuts", text: "Shortcuts", depth: 3 },
    { id: "deep", text: "Too deep", depth: 4 },
  ];

  it("T18/T25/T19 links levels 2-3, is a named landmark, empty without headings", () => {
    const { container } = render(<HelpToc headings={headings} />);
    expect(link("Setup")).toHaveAttribute("href", "#setup");
    expect(link("Shortcuts")).toHaveAttribute("href", "#shortcuts");
    expect(screen.queryByText("Too deep")).not.toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "On this page" })).toBeInTheDocument();
    const empty = render(<HelpToc headings={[headings[2]]} />);
    expect(empty.container).toBeEmptyDOMElement();
    expect(container).not.toBeEmptyDOMElement();
  });
});

describe("RoleBadge", () => {
  it("T20/T21 shows DM and Admin badges only; nothing for shared", () => {
    const { container } = render(<RoleBadge roles={["dm", "admin"]} />);
    expect(container).toHaveTextContent("DMAdmin");
    const shared = render(<RoleBadge roles={["shared"]} />);
    expect(shared.container).toBeEmptyDOMElement();
  });
});

describe("WorkflowStepper / RelatedGuides", () => {
  it("T22 renders Previous/Next links and nothing without neighbors", () => {
    const { container } = render(
      <WorkflowStepper prev={item({ slug: "dm/a" })} next={item({ slug: "dm/c" })} />,
    );
    expect(link(/Previous/)).toHaveAttribute("href", "/help/dm/a");
    expect(link(/Next/)).toHaveAttribute("href", "/help/dm/c");
    expect(container).not.toBeEmptyDOMElement();
    expect(render(<WorkflowStepper />).container).toBeEmptyDOMElement();
  });

  it("T23 lists related articles and renders nothing when empty", () => {
    render(<RelatedGuides articles={[item({ slug: "ref/dice" })]} />);
    expect(screen.getByText("Related Guides")).toBeInTheDocument();
    expect(link("Title ref/dice")).toHaveAttribute("href", "/help/ref/dice");
    expect(render(<RelatedGuides articles={[]} />).container.querySelector("section:empty")).toBeNull();
  });
});

describe("FeedbackTrigger", () => {
  it("T24 opens the modal and restores focus on close", () => {
    render(<FeedbackTrigger />);
    const trigger = screen.getByRole("button", { name: "Still stuck? Send Feedback" });
    fireEvent.click(trigger);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Close feedback"));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(trigger).toHaveFocus();
  });
});
