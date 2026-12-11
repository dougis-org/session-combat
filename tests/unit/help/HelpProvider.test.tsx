import React, { useState } from "react";
import { act, render, screen } from "@testing-library/react";
import { HelpProvider, useHelp } from "@/lib/components/help/HelpProvider";

jest.mock("@/lib/components/help/HelpDrawer", () => ({
  HelpDrawer: () => null,
}));
jest.mock("@/lib/components/FeedbackModal", () => ({
  FeedbackModal: ({ isOpen }: { isOpen: boolean }) =>
    isOpen ? <div data-testid="feedback-open" /> : null,
}));

const apiRef: { current: ReturnType<typeof useHelp> | null } = { current: null };
const api = new Proxy({} as ReturnType<typeof useHelp>, {
  get: (_t, key) => (apiRef.current as unknown as Record<string | symbol, unknown>)[key],
});
function Probe() {
  const value = useHelp();
  React.useEffect(() => {
    apiRef.current = value;
  });
  return (
    <div data-testid="state">
      {String(value.isOpen)}|{String(value.slug)}|{String(value.anchor)}
    </div>
  );
}

describe("HelpProvider", () => {
  it("T1: openHelp/closeHelp toggle isOpen; slug and anchor default null", () => {
    render(
      <HelpProvider>
        <Probe />
      </HelpProvider>,
    );
    expect(screen.getByTestId("state")).toHaveTextContent("false|null|null");
    act(() => api.openHelp());
    expect(screen.getByTestId("state")).toHaveTextContent("true|null|null");
    act(() => api.closeHelp());
    expect(screen.getByTestId("state")).toHaveTextContent("false|null|null");
  });

  it("openHelp(slug, anchor) records both and openFeedback closes drawer then opens modal", () => {
    render(
      <HelpProvider>
        <Probe />
      </HelpProvider>,
    );
    act(() => api.openHelp("dm/running-combat", "concentration"));
    expect(screen.getByTestId("state")).toHaveTextContent(
      "true|dm/running-combat|concentration",
    );
    act(() => api.openFeedback());
    expect(screen.getByTestId("state")).toHaveTextContent("false|null|null");
    expect(screen.getByTestId("feedback-open")).toBeInTheDocument();
  });

  it("T2: child state survives open/close without remount", () => {
    const mounts = jest.fn();
    function Counter() {
      const [n, setN] = useState(0);
      React.useEffect(() => mounts(), []);
      return (
        <button onClick={() => setN((v) => v + 1)} data-testid="c">
          {n}
        </button>
      );
    }
    render(
      <HelpProvider>
        <Counter />
        <Probe />
      </HelpProvider>,
    );
    for (let i = 0; i < 3; i++) act(() => screen.getByTestId("c").click());
    act(() => api.openHelp());
    act(() => api.closeHelp());
    expect(screen.getByTestId("c")).toHaveTextContent("3");
    expect(mounts).toHaveBeenCalledTimes(1);
  });

  it("T3: useHelp outside the provider throws naming HelpProvider", () => {
    const spy = jest.spyOn(console, "error").mockImplementation(() => undefined);
    expect(() => render(<Probe />)).toThrow(/HelpProvider/);
    spy.mockRestore();
  });
});
