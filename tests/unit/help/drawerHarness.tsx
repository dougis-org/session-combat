import React, { useEffect } from "react";
import { render } from "@testing-library/react";
import { HelpProvider, useHelp } from "@/lib/components/help/HelpProvider";
import { createHelpSearch } from "@/lib/help/search";
import { resolveContextualHelp } from "@/lib/help/routeContext";
import type { HelpSearchEntry } from "@/lib/help/types";

/** Factory body for jest.mock("@/lib/components/help/helpData"). */
export function helpDataMockFactory() {
  return {
    get helpCenterAvailable() {
      return (globalThis as unknown as { __helpCenter?: boolean }).__helpCenter !== false;
    },
    loadHelpSearch: jest.fn(),
    fetchHelpArticle: jest.fn(),
    resolveContextualHelp: jest.fn(),
  };
}

export const INDEX: HelpSearchEntry[] = [
  {
    slug: "dm/running-combat",
    title: "Running Combat",
    summary: "How a DM runs combat rounds.",
    headings: ["Concentration"],
    keywords: ["combat", "initiative"],
    roles: ["dm"],
    routes: ["/campaigns/*/combat"],
  },
  {
    slug: "player/joining-a-campaign",
    title: "Joining a Campaign",
    summary: "How a player joins a campaign.",
    headings: ["Invite links"],
    keywords: ["join"],
    roles: ["player"],
    routes: ["/campaigns"],
  },
  {
    slug: "shared/overview",
    title: "Overview",
    summary: "What the app does.",
    headings: ["Start here"],
    keywords: ["intro"],
    roles: ["shared"],
    routes: [],
  },
];

export interface SetupOptions {
  pathname?: string;
  isDM?: boolean;
  isAdmin?: boolean;
  helpCenter?: boolean;
  article?: unknown | null;
  index?: HelpSearchEntry[];
}

export function helpDataMock() {
  return jest.requireMock("@/lib/components/help/helpData") as {
    loadHelpSearch: jest.Mock;
    fetchHelpArticle: jest.Mock;
    resolveContextualHelp: jest.Mock;
  };
}

export function configure(opts: SetupOptions = {}) {
  jest.clearAllMocks();
  const index = opts.index ?? INDEX;
  (globalThis as unknown as { __helpCenter?: boolean }).__helpCenter = opts.helpCenter ?? true;
  const nav = jest.requireMock("next/navigation") as { usePathname: jest.Mock };
  nav.usePathname.mockReturnValue(opts.pathname ?? "/");
  const auth = jest.requireMock("@/lib/hooks/useAuth") as { useAuth: jest.Mock };
  auth.useAuth.mockReturnValue({ user: { userId: "u1", isAdmin: opts.isAdmin ?? false } });
  const dm = jest.requireMock("@/lib/hooks/useIsDM") as { useIsDM: jest.Mock };
  dm.useIsDM.mockReturnValue({ isDM: opts.isDM ?? false, loading: false, error: null });
  const data = helpDataMock();
  data.loadHelpSearch.mockResolvedValue({ index, search: createHelpSearch(index) });
  data.resolveContextualHelp.mockImplementation(resolveContextualHelp);
  data.fetchHelpArticle.mockResolvedValue(
    opts.article === undefined
      ? {
          slug: "dm/running-combat",
          title: "Running Combat",
          html: '<h2 id="concentration">Concentration</h2><p>Body</p>',
          headings: [{ id: "concentration", text: "Concentration", level: 2 }],
        }
      : opts.article,
  );
}

const apiRef: { current: ReturnType<typeof useHelp> | null } = { current: null };
export const help = () => apiRef.current as ReturnType<typeof useHelp>;
function Opener() {
  const value = useHelp();
  useEffect(() => {
    apiRef.current = value;
  });
  return <button>trigger</button>;
}

export function renderApp(opts: SetupOptions = {}) {
  configure(opts);
  return render(
    <HelpProvider>
      <Opener />
    </HelpProvider>,
  );
}
