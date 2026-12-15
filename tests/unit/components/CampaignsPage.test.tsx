import React from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MockFetchResponse } from '@/tests/unit/helpers/mockFetchResponse';
import { CampaignsContent } from '@/app/campaigns/page';

jest.mock('@/lib/components/ProtectedRoute', () => ({
  ProtectedRoute: ({ children }: { children: React.ReactNode }) => React.createElement(React.Fragment, null, children),
}));

function jsonResponse(body: unknown, status = 200): Response {
  return new MockFetchResponse(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  }) as unknown as Response;
}

const MOCK_CAMPAIGN = {
  id: 'camp-1',
  userId: 'user-1',
  name: 'My Campaign',
  moduleName: 'LMoP',
  chapters: [],
  status: 'planning',
  notes: '',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  memberRole: 'dm',
  memberStatus: 'active',
};

const MOCK_TEMPLATE = {
  id: 'tpl-1',
  userId: 'GLOBAL',
  isGlobal: true,
  name: 'Lost Mine of Phandelver',
  moduleName: 'LMoP',
  chapters: [
    { id: 'ch-1', title: 'Chapter 1', order: 0 },
    { id: 'ch-2', title: 'Chapter 2', order: 1 },
    { id: 'ch-3', title: 'Chapter 3', order: 2 },
    { id: 'ch-4', title: 'Chapter 4', order: 3 },
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

let originalFetch: typeof global.fetch;

beforeEach(() => {
  originalFetch = global.fetch;
});

afterEach(() => {
  global.fetch = originalFetch;
  jest.clearAllMocks();
});

function setupFetch(campaigns: unknown[] = [], templates: unknown[] = []) {
  global.fetch = jest.fn(async (input: RequestInfo | URL) => {
    const url = input.toString();
    if (url === '/api/campaigns') return jsonResponse(campaigns);
    if (url === '/api/campaigns/global') return jsonResponse(templates);
    return jsonResponse({ error: 'not found' }, 404);
  }) as typeof fetch;
}

function renderPage() {
  render(<CampaignsContent />);
}

describe('Campaign Catalog UI', () => {
  let user: ReturnType<typeof userEvent.setup>;
  beforeEach(() => { user = userEvent.setup(); });

  it('renders Campaign Catalog section heading', async () => {
    setupFetch([], [MOCK_TEMPLATE]);
    renderPage();
    expect(await screen.findByText('Campaign Catalog')).toBeInTheDocument();
  });

  it('catalog section appears after user campaigns section in DOM', async () => {
    setupFetch([MOCK_CAMPAIGN], [MOCK_TEMPLATE]);
    renderPage();
    await screen.findByText('Campaign Catalog');
    const headings = screen.getAllByRole('heading');
    const campaignsIndex = headings.findIndex(h => h.textContent?.includes('Campaigns'));
    const catalogIndex = headings.findIndex(h => h.textContent?.includes('Campaign Catalog'));
    expect(campaignsIndex).toBeGreaterThanOrEqual(0);
    expect(catalogIndex).toBeGreaterThan(campaignsIndex);
  });

  it('shows template name, moduleName, chapter count, and Copy button', async () => {
    setupFetch([], [MOCK_TEMPLATE]);
    renderPage();
    expect(await screen.findByText('Lost Mine of Phandelver')).toBeInTheDocument();
    expect(screen.getByText('LMoP')).toBeInTheDocument();
    expect(screen.getByText('4 chapters')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /copy/i })).toBeInTheDocument();
  });

  it('shows empty state when catalog is empty', async () => {
    setupFetch([], []);
    renderPage();
    expect(await screen.findByText('No campaign templates available yet.')).toBeInTheDocument();
  });

  it('Copy button calls POST to correct URL and refreshes campaigns', async () => {
    const newCampaign = { ...MOCK_CAMPAIGN, id: 'camp-new', name: 'Lost Mine of Phandelver' };
    let campaignsList = [MOCK_CAMPAIGN];

    global.fetch = jest.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = input.toString();
      if (url === '/api/campaigns') return jsonResponse(campaignsList);
      if (url === '/api/campaigns/global') return jsonResponse([MOCK_TEMPLATE]);
      if (url === `/api/campaigns/global/${MOCK_TEMPLATE.id}/copy` && init?.method === 'POST') {
        campaignsList = [...campaignsList, newCampaign];
        return jsonResponse(newCampaign, 201);
      }
      return jsonResponse({ error: 'not found' }, 404);
    }) as typeof fetch;

    renderPage();

    const copyButton = await screen.findByRole('button', { name: /copy/i });

    await user.click(copyButton);

    const fetchMock = global.fetch as jest.MockedFunction<typeof fetch>;
    const copyCall = fetchMock.mock.calls.find(
      ([url, init]) => url.toString().includes('/copy') && (init as RequestInit)?.method === 'POST'
    );
    expect(copyCall).toBeTruthy();
  });

  it('Copy button shows loading state during in-flight request', async () => {
    let resolveCopy!: (value: unknown) => void;
    const copyPromise = new Promise((resolve) => { resolveCopy = resolve; });

    global.fetch = jest.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = input.toString();
      if (url === '/api/campaigns') return jsonResponse([]);
      if (url === '/api/campaigns/global') return jsonResponse([MOCK_TEMPLATE]);
      if (url.includes('/copy') && (init as RequestInit)?.method === 'POST') {
        await copyPromise;
        return jsonResponse({}, 201);
      }
      return jsonResponse({ error: 'not found' }, 404);
    }) as typeof fetch;

    renderPage();

    const copyButton = await screen.findByRole('button', { name: /copy/i });

    await user.click(copyButton);

    const loadingButton = await screen.findByRole('button', { name: /copying/i });
    expect(loadingButton).toBeInTheDocument();
    expect(loadingButton).toBeDisabled();

    resolveCopy(undefined);
    await copyPromise;
    await screen.findByRole('button', { name: /^copy$/i });
  });

  it('Copy failure shows inline error message', async () => {
    global.fetch = jest.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = input.toString();
      if (url === '/api/campaigns') return jsonResponse([]);
      if (url === '/api/campaigns/global') return jsonResponse([MOCK_TEMPLATE]);
      if (url.includes('/copy') && (init as RequestInit)?.method === 'POST') {
        return jsonResponse({ error: 'Server error' }, 500);
      }
      return jsonResponse({ error: 'not found' }, 404);
    }) as typeof fetch;

    renderPage();

    const copyButton = await screen.findByRole('button', { name: /copy/i });
    await user.click(copyButton);

    expect(await screen.findByText('Server error')).toBeInTheDocument();
  });

  it('catalog fetch failure does not crash page — user campaigns still render', async () => {
    global.fetch = jest.fn(async (input: RequestInfo | URL) => {
      const url = input.toString();
      if (url === '/api/campaigns') return jsonResponse([MOCK_CAMPAIGN]);
      if (url === '/api/campaigns/global') return jsonResponse({ error: 'DB error' }, 500);
      return jsonResponse({ error: 'not found' }, 404);
    }) as typeof fetch;

    renderPage();

    expect(await screen.findByText('My Campaign')).toBeInTheDocument();
    expect(screen.getByText('Campaign Catalog')).toBeInTheDocument();
  });

  describe('Catalog search', () => {
    const TEMPLATE_A = { ...MOCK_TEMPLATE, id: 'tpl-a', name: 'Curse of Strahd' };
    const TEMPLATE_B = { ...MOCK_TEMPLATE, id: 'tpl-b', name: 'Rime of the Frostmaiden' };
    const TEMPLATE_C = { ...MOCK_TEMPLATE, id: 'tpl-c', name: 'Candlekeep Mysteries' };

    it('shows search input when templates are present', async () => {
      setupFetch([], [TEMPLATE_A]);
      renderPage();
      expect(await screen.findByRole('textbox', { name: /search templates/i })).toBeInTheDocument();
    });

    it('filters templates by name (case-insensitive)', async () => {
      setupFetch([], [TEMPLATE_A, TEMPLATE_B, TEMPLATE_C]);
      renderPage();
      await screen.findByText('Curse of Strahd');

      const searchInput = screen.getByRole('textbox', { name: /search templates/i });
      await user.type(searchInput, 'rim');

      expect(screen.getByText('Rime of the Frostmaiden')).toBeInTheDocument();
      expect(screen.queryByText('Curse of Strahd')).not.toBeInTheDocument();
      expect(screen.queryByText('Candlekeep Mysteries')).not.toBeInTheDocument();
    });

    it('shows all templates when search is empty', async () => {
      setupFetch([], [TEMPLATE_A, TEMPLATE_B]);
      renderPage();
      await screen.findByText('Curse of Strahd');

      expect(screen.getByText('Curse of Strahd')).toBeInTheDocument();
      expect(screen.getByText('Rime of the Frostmaiden')).toBeInTheDocument();
    });

    it('shows empty-state message when no templates match search', async () => {
      setupFetch([], [TEMPLATE_A, TEMPLATE_B]);
      renderPage();
      await screen.findByText('Curse of Strahd');

      const searchInput = screen.getByRole('textbox', { name: /search templates/i });
      await user.type(searchInput, 'zzznomatch');

      expect(screen.queryByText('Curse of Strahd')).not.toBeInTheDocument();
      expect(screen.getByText('No templates match your search.')).toBeInTheDocument();
    });

    it('search does not trigger additional network requests', async () => {
      setupFetch([], [TEMPLATE_A, TEMPLATE_B]);
      renderPage();
      await screen.findByText('Curse of Strahd');

      const callsBefore = (global.fetch as jest.MockedFunction<typeof fetch>).mock.calls.length;

      const searchInput = screen.getByRole('textbox', { name: /search templates/i });
      await user.type(searchInput, 'strahd');

      const callsAfter = (global.fetch as jest.MockedFunction<typeof fetch>).mock.calls.length;
      expect(callsAfter).toBe(callsBefore);
    });

    it('search trims leading and trailing whitespace', async () => {
      setupFetch([], [TEMPLATE_A, TEMPLATE_B]);
      renderPage();
      await screen.findByText('Curse of Strahd');

      const searchInput = screen.getByRole('textbox', { name: /search templates/i });
      await user.type(searchInput, '  strahd  ');

      expect(screen.getByText('Curse of Strahd')).toBeInTheDocument();
      expect(screen.queryByText('Rime of the Frostmaiden')).not.toBeInTheDocument();
    });
  });

  describe('Campaign active chapter display', () => {
    it('displays active chapter when campaign has currentChapterId', async () => {
      const campaignWithActiveCh = {
        ...MOCK_CAMPAIGN,
        currentChapterId: 'ch-2',
        chapters: [
          { id: 'ch-1', title: 'Arrival', order: 0 },
          { id: 'ch-2', title: 'The Inn', order: 1 },
        ],
      };
      setupFetch([campaignWithActiveCh], []);
      renderPage();
      expect(await screen.findByText(/📖 Current Chapter: Ch\. 2: The Inn/)).toBeInTheDocument();
    });

    it('displays standard chapter count when no active chapter is selected', async () => {
      const campaignNoActiveCh = {
        ...MOCK_CAMPAIGN,
        chapters: [
          { id: 'ch-1', title: 'Arrival', order: 0 },
          { id: 'ch-2', title: 'The Inn', order: 1 },
        ],
      };
      setupFetch([campaignNoActiveCh], []);
      renderPage();
      await screen.findByText('2 chapters');
      expect(screen.queryByText(/📖 Current Chapter:/)).not.toBeInTheDocument();
    });
  });

  describe('Session Log link', () => {
    it('renders a Session Log link pointing to /campaigns/[id]/sessions', async () => {
      setupFetch([MOCK_CAMPAIGN], []);
      renderPage();
      await screen.findByText('My Campaign');
      const links = screen.getAllByRole('link');
      const sessionLink = links.find(a => a.textContent?.includes('Session Log'));
      expect(sessionLink).toBeTruthy();
      expect(sessionLink?.getAttribute('href')).toBe(`/campaigns/${MOCK_CAMPAIGN.id}/sessions`);
    });
  });

  describe('Encounters and Start Combat links', () => {
    it('renders an Encounters link pointing to /campaigns/[id]/encounters', async () => {
      const activeCampaign = { ...MOCK_CAMPAIGN, status: 'active' as const };
      setupFetch([activeCampaign], []);
      renderPage();
      await screen.findAllByText('My Campaign');
      const links = screen.getAllByRole('link');
      const encountersLink = links.find(a => a.textContent?.trim() === 'Encounters');
      expect(encountersLink).toBeTruthy();
      expect(encountersLink?.getAttribute('href')).toBe(`/campaigns/${activeCampaign.id}/encounters`);
    });

    it('renders a Start Combat link pointing to /campaigns/[id]/combat', async () => {
      const activeCampaign = { ...MOCK_CAMPAIGN, status: 'active' as const };
      setupFetch([activeCampaign], []);
      renderPage();
      await screen.findAllByText('My Campaign');
      const links = screen.getAllByRole('link');
      const startCombatLink = links.find(a => a.textContent?.trim() === 'Start Combat');
      expect(startCombatLink).toBeTruthy();
      expect(startCombatLink?.getAttribute('href')).toBe(`/campaigns/${activeCampaign.id}/combat`);
    });

    it('does not render a Start Encounter link or a link to /encounters', async () => {
      const activeCampaign = { ...MOCK_CAMPAIGN, status: 'active' as const };
      setupFetch([activeCampaign], []);
      renderPage();
      await screen.findAllByText('My Campaign');
      const links = screen.getAllByRole('link');
      expect(links.find(a => a.textContent?.includes('Start Encounter'))).toBeFalsy();
      expect(links.find(a => a.getAttribute('href') === '/encounters')).toBeFalsy();
    });

    it('sibling links Members, Prompt Builder, Library, Session Log remain present', async () => {
      const activeCampaign = { ...MOCK_CAMPAIGN, status: 'active' as const };
      setupFetch([activeCampaign], []);
      renderPage();
      await screen.findAllByText('My Campaign');
      const links = screen.getAllByRole('link');
      expect(links.find(a => a.textContent?.trim() === 'Members')).toBeTruthy();
      expect(links.find(a => a.textContent?.includes('Prompt Builder'))).toBeTruthy();
      expect(links.find(a => a.textContent?.includes('Library'))).toBeTruthy();
      expect(links.find(a => a.textContent?.includes('Session Log'))).toBeTruthy();
    });
  });

  describe('Guide link (#909)', () => {
    it('renders a Guide link on active DM campaign cards', async () => {
      setupFetch([{ ...MOCK_CAMPAIGN, status: 'active' }], []);
      renderPage();
      await screen.findAllByText('My Campaign');
      const guides = screen.getAllByRole('link').filter(a => a.textContent?.trim() === 'Guide');
      expect(guides).toHaveLength(1);
      expect(guides[0].getAttribute('href')).toBe(`/campaigns/${MOCK_CAMPAIGN.id}/guide`);
    });
  });

  describe('Members link', () => {
    it('renders a Members link pointing to /campaigns/[id]', async () => {
      setupFetch([MOCK_CAMPAIGN], []);
      renderPage();
      await screen.findByText('My Campaign');
      const links = screen.getAllByRole('link');
      const membersLink = links.find(a => a.textContent?.trim() === 'Members');
      expect(membersLink).toBeTruthy();
      expect(membersLink?.getAttribute('href')).toBe(`/campaigns/${MOCK_CAMPAIGN.id}`);
    });
  });

  describe('FR1 — Status chip visible alongside campaign name', () => {
    it('campaign list: status chip present in document', async () => {
      setupFetch([MOCK_CAMPAIGN], []);
      renderPage();
      await screen.findByText('My Campaign');
      expect(screen.getByText('Planning')).toBeInTheDocument();
    });

    it('campaign list: status chip is in a different container than action buttons', async () => {
      setupFetch([MOCK_CAMPAIGN], []);
      renderPage();
      await screen.findByText('My Campaign');
      const heading = screen.getByRole('heading', { name: 'My Campaign' });
      const headerRow = heading.parentElement!;
      expect(headerRow.querySelector('button')).not.toBeInTheDocument();
      expect(headerRow.querySelector('a')).not.toBeInTheDocument();
    });

    it('active campaigns: status chip present for active campaign', async () => {
      const activeCampaign = { ...MOCK_CAMPAIGN, status: 'active' as const };
      setupFetch([activeCampaign], []);
      renderPage();
      await screen.findAllByText('My Campaign');
      expect(screen.getAllByText('Active').length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('FR2 — Action buttons below header, never overlapping', () => {
    it('campaign list: all action buttons present', async () => {
      setupFetch([MOCK_CAMPAIGN], []);
      renderPage();
      await screen.findByText('My Campaign');
      expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();
      const links = screen.getAllByRole('link');
      expect(links.find(a => a.textContent?.trim() === 'Members')).toBeTruthy();
      expect(links.find(a => a.textContent?.includes('Session Log'))).toBeTruthy();
    });

    it('campaign list: heading precedes Edit button in DOM order', async () => {
      setupFetch([MOCK_CAMPAIGN], []);
      renderPage();
      await screen.findByText('My Campaign');
      const heading = screen.getByRole('heading', { name: 'My Campaign' });
      const editButton = screen.getByRole('button', { name: 'Edit' });
      expect(
        heading.compareDocumentPosition(editButton) & Node.DOCUMENT_POSITION_FOLLOWING
      ).toBeTruthy();
    });

    it('active campaigns: action links present', async () => {
      const activeCampaign = { ...MOCK_CAMPAIGN, status: 'active' as const };
      setupFetch([activeCampaign], []);
      renderPage();
      await screen.findAllByText('My Campaign');
      const links = screen.getAllByRole('link');
      expect(links.find(a => a.textContent?.trim() === 'Members')).toBeTruthy();
      expect(links.find(a => a.textContent?.includes('Prompt Builder'))).toBeTruthy();
      expect(links.find(a => a.textContent?.includes('Library'))).toBeTruthy();
      expect(links.find(a => a.textContent?.trim() === 'Encounters')).toBeTruthy();
      expect(links.find(a => a.textContent?.includes('Start Combat'))).toBeTruthy();
    });

    it('active campaigns: heading precedes Members link in DOM order', async () => {
      const activeCampaign = { ...MOCK_CAMPAIGN, status: 'active' as const };
      setupFetch([activeCampaign], []);
      renderPage();
      await screen.findAllByText('My Campaign');
      const headings = screen.getAllByRole('heading', { name: 'My Campaign' });
      const links = screen.getAllByRole('link');
      const membersLink = links.find(a => a.textContent?.trim() === 'Members');
      expect(membersLink).toBeDefined();
      expect(
        headings[0].compareDocumentPosition(membersLink!) & Node.DOCUMENT_POSITION_FOLLOWING
      ).toBeTruthy();
    });
  });

  describe('FR3 — Long titles truncate gracefully', () => {
    it('campaign list: title heading has truncate class', async () => {
      setupFetch([MOCK_CAMPAIGN], []);
      renderPage();
      const heading = await screen.findByRole('heading', { name: 'My Campaign' });
      expect(heading.classList.contains('truncate')).toBe(true);
    });

    it('campaign list: title heading has min-w-0 class', async () => {
      setupFetch([MOCK_CAMPAIGN], []);
      renderPage();
      const heading = await screen.findByRole('heading', { name: 'My Campaign' });
      expect(heading.classList.contains('min-w-0')).toBe(true);
    });
  });

  describe('FR4 — All existing action links remain functional', () => {
    it('campaign list: Edit button opens editor', async () => {
      setupFetch([MOCK_CAMPAIGN], []);
      renderPage();
      await screen.findByText('My Campaign');
      await user.click(screen.getByRole('button', { name: 'Edit' }));
      expect(await screen.findByRole('heading', { level: 2, name: 'Edit Campaign' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Done' })).toBeInTheDocument();
    });

    const deleteCalls = () =>
      (global.fetch as jest.Mock).mock.calls.filter(([, init]) => init?.method === 'DELETE');

    it('T7: campaign list: confirming the Delete dialog deletes the campaign once', async () => {
      setupFetch([MOCK_CAMPAIGN], []);
      renderPage();
      await screen.findByText('My Campaign');
      await user.click(screen.getByRole('button', { name: 'Delete' }));

      expect(screen.getByText('Delete campaign?')).toBeInTheDocument();
      expect(screen.getByText('Are you sure you want to delete this campaign?')).toBeInTheDocument();
      expect(screen.getByTestId('confirm-dialog-cancel')).toHaveTextContent('Keep');
      expect(deleteCalls()).toHaveLength(0);

      await user.click(screen.getByTestId('confirm-dialog-confirm'));
      await waitFor(() => expect(deleteCalls()).toHaveLength(1));
      expect(deleteCalls()[0][0]).toBe('/api/campaigns/camp-1');
    });

    it('T8: campaign list: cancelling the Delete dialog sends no DELETE', async () => {
      setupFetch([MOCK_CAMPAIGN], []);
      renderPage();
      await screen.findByText('My Campaign');
      await user.click(screen.getByRole('button', { name: 'Delete' }));
      await user.click(screen.getByTestId('confirm-dialog-cancel'));

      expect(screen.queryByTestId('confirm-dialog-confirm')).not.toBeInTheDocument();
      expect(deleteCalls()).toHaveLength(0);
    });

    it('active campaigns: Members link has correct href', async () => {
      const activeCampaign = { ...MOCK_CAMPAIGN, id: 'active-1', status: 'active' as const };
      setupFetch([activeCampaign], []);
      renderPage();
      await screen.findAllByText('My Campaign');
      const links = screen.getAllByRole('link');
      const membersLinks = links.filter(a => a.textContent?.trim() === 'Members');
      const activeLink = membersLinks.find(a => a.getAttribute('href') === `/campaigns/${activeCampaign.id}`);
      expect(activeLink).toBeTruthy();
    });
  });
});


describe('Onboarding checklists on /campaigns', () => {
  const ACTIVE_DM = { ...MOCK_CAMPAIGN, id: 'dm-1', status: 'active' as const };
  const PLAYER_CAMPAIGN = {
    ...MOCK_CAMPAIGN,
    id: 'pl-1',
    name: 'Player Campaign',
    memberRole: 'player',
    memberStatus: 'active',
  };
  const INVITED_CAMPAIGN = { ...PLAYER_CAMPAIGN, id: 'inv-1', name: 'Invited Campaign', memberStatus: 'invited' };

  function setupData(data: {
    campaigns?: unknown[];
    parties?: unknown[];
    characters?: unknown[];
    session?: unknown | null;
  }) {
    global.fetch = jest.fn(async (input: RequestInfo | URL) => {
      const url = input.toString();
      if (url === '/api/campaigns') return jsonResponse(data.campaigns ?? []);
      if (url === '/api/campaigns/global') return jsonResponse([]);
      if (url === '/api/parties') return jsonResponse(data.parties ?? []);
      if (url === '/api/characters') return jsonResponse(data.characters ?? []);
      if (/^\/api\/campaigns\/[^/]+\/sessions\?limit=1$/.test(url)) {
        return jsonResponse(data.session ? [data.session] : []);
      }
      return jsonResponse({ error: 'not found' }, 404);
    }) as typeof fetch;
  }

  const calledUrls = () => (global.fetch as jest.Mock).mock.calls.map((c) => String(c[0]));
  const DM_TITLE = 'DM First-Session Checklist';
  const PLAYER_TITLE = 'Player Join & Play Checklist';
  const expand = async (region: HTMLElement) =>
    userEvent.click(within(region).getByRole('button', { expanded: false }));
  const stepBadge = (region: HTMLElement, label: string) =>
    within(region)
      .getAllByRole('listitem')
      .find((li) => li.textContent?.includes(label))!;

  it('TC-06: DM checklist shows 5 steps, auto-checks from live data, adds no fetches', async () => {
    setupData({
      campaigns: [ACTIVE_DM],
      parties: [{ id: 'p1', name: 'Party', campaignId: 'dm-1', members: [] }],
      session: { id: 's1', sessionNumber: 1, datePlayed: new Date().toISOString() },
    });
    renderPage();
    const region = await screen.findByRole('region', { name: DM_TITLE });
    await expand(region);
    expect(within(region).getAllByRole('listitem')).toHaveLength(5);
    await waitFor(() =>
      expect(within(stepBadge(region, 'Start Session')).getByText('Complete')).toBeInTheDocument(),
    );
    expect(within(stepBadge(region, 'Create or Copy Campaign')).getByText('Complete')).toBeInTheDocument();
    expect(within(stepBadge(region, 'Invite Players or Link Party')).getByText('Complete')).toBeInTheDocument();
    expect(within(stepBadge(region, 'Add or Link Encounter')).getByText('To do')).toBeInTheDocument();
    expect(within(stepBadge(region, 'Run Combat')).getByText('To do')).toBeInTheDocument();
    expect(within(region).getByRole('link', { name: 'Add or Link Encounter' })).toHaveAttribute(
      'href',
      '/campaigns/dm-1/encounters',
    );
    expect(within(region).getByRole('link', { name: 'Run Combat' })).toHaveAttribute(
      'href',
      '/campaigns/dm-1/combat',
    );
    expect([...new Set(calledUrls())].sort()).toEqual(
      [
        '/api/campaigns',
        '/api/campaigns/dm-1/sessions?limit=1',
        '/api/campaigns/global',
        '/api/characters',
        '/api/parties',
      ].sort(),
    );
    expect(screen.queryByRole('region', { name: PLAYER_TITLE })).not.toBeInTheDocument();
  });

  it('DM checklist shows for a brand-new user with nothing yet', async () => {
    setupData({});
    renderPage();
    const region = await screen.findByRole('region', { name: DM_TITLE });
    await expand(region);
    expect(within(region).getByRole('link', { name: 'Run Combat' })).toHaveAttribute('href', '/combat');
    expect(within(stepBadge(region, 'Create or Copy Campaign')).getByText('To do')).toBeInTheDocument();
  });

  it('TC-07: a pure player does not see the DM checklist', async () => {
    setupData({ campaigns: [PLAYER_CAMPAIGN] });
    renderPage();
    await screen.findByRole('region', { name: PLAYER_TITLE });
    expect(screen.queryByRole('region', { name: DM_TITLE })).not.toBeInTheDocument();
  });

  it('TC-08: player checklist auto-checks character and invite, leaves assign/chat actionable', async () => {
    setupData({ campaigns: [PLAYER_CAMPAIGN], characters: [{ id: 'c1', name: 'Hero' }] });
    renderPage();
    const region = await screen.findByRole('region', { name: PLAYER_TITLE });
    await expand(region);
    expect(within(region).getAllByRole('listitem')).toHaveLength(4);
    expect(within(stepBadge(region, 'Create or Import Character')).getByText('Complete')).toBeInTheDocument();
    expect(within(stepBadge(region, 'Accept Invite')).getByText('Complete')).toBeInTheDocument();
    const assign = stepBadge(region, 'Assign Character to Party');
    expect(within(assign).getByText('To do')).toBeInTheDocument();
    expect(within(assign).getByRole('link')).toHaveAttribute('href', '/campaigns/pl-1');
    const chat = stepBadge(region, 'Join Live Session Chat');
    expect(within(chat).getByText('To do')).toBeInTheDocument();
    expect(within(chat).getByRole('link')).toHaveAttribute('href', '/campaigns/pl-1');
  });

  it('player checklist shows for an invited-only user with unchecked invite step', async () => {
    setupData({ campaigns: [INVITED_CAMPAIGN] });
    renderPage();
    const region = await screen.findByRole('region', { name: PLAYER_TITLE });
    await expand(region);
    expect(within(stepBadge(region, 'Accept Invite')).getByText('To do')).toBeInTheDocument();
    expect(screen.queryByRole('region', { name: DM_TITLE })).not.toBeInTheDocument();
  });
});

describe('CampaignEditor auto-save integration on /campaigns', () => {
  let user: ReturnType<typeof userEvent.setup>;
  beforeEach(() => {
    user = userEvent.setup();
  });

  it('T4.1: clicking Active in Edit mode PATCHes campaign, keeps editor open, and moves card into Active Campaigns without re-fetching GET /api/campaigns', async () => {
    const updatedCampaign = { ...MOCK_CAMPAIGN, status: 'active' as const };
    global.fetch = jest.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = input.toString();
      if (url === '/api/campaigns' && (!init?.method || init.method === 'GET')) {
        return jsonResponse([MOCK_CAMPAIGN]);
      }
      if (url === '/api/campaigns/global') return jsonResponse([]);
      if (url === '/api/parties') return jsonResponse([]);
      if (url === '/api/characters') return jsonResponse([]);
      if (url === `/api/campaigns/${MOCK_CAMPAIGN.id}` && init?.method === 'PATCH') {
        return jsonResponse(updatedCampaign);
      }
      if (/^\/api\/campaigns\/[^/]+\/sessions\?limit=1$/.test(url)) {
        return jsonResponse([]);
      }
      return jsonResponse({ error: 'not found' }, 404);
    }) as typeof fetch;

    renderPage();
    await screen.findByText('My Campaign');
    expect(screen.getByText(/No active campaigns/i)).toBeInTheDocument();

    const fetchMock = global.fetch as jest.Mock;
    const getCampaignsCallsBefore = fetchMock.mock.calls.filter(
      ([u, i]) => u.toString() === '/api/campaigns' && (!i?.method || i.method === 'GET'),
    ).length;

    await user.click(screen.getByRole('button', { name: 'Edit' }));
    await user.click(screen.getByTestId('status-option-active'));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Saved');
    });

    // Editor stays open
    expect(screen.getByRole('heading', { level: 2, name: 'Edit Campaign' })).toBeInTheDocument();
    // Active Campaigns section now includes the campaign (empty CTA gone)
    expect(screen.queryByText(/No active campaigns/i)).not.toBeInTheDocument();
    expect(screen.getAllByRole('heading', { name: 'My Campaign' }).length).toBeGreaterThanOrEqual(2);

    // Did not re-fetch GET /api/campaigns
    const getCampaignsCallsAfter = fetchMock.mock.calls.filter(
      ([u, i]) => u.toString() === '/api/campaigns' && (!i?.method || i.method === 'GET'),
    ).length;
    expect(getCampaignsCallsAfter).toBe(getCampaignsCallsBefore);
  });

  it('T4.2: when PATCH returns an error, CampaignEditor stays open and surfaces inline error + Retry', async () => {
    global.fetch = jest.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = input.toString();
      if (url === '/api/campaigns') return jsonResponse([MOCK_CAMPAIGN]);
      if (url === '/api/campaigns/global') return jsonResponse([]);
      if (url === '/api/parties') return jsonResponse([]);
      if (url === '/api/characters') return jsonResponse([]);
      if (url === `/api/campaigns/${MOCK_CAMPAIGN.id}` && init?.method === 'PATCH') {
        return jsonResponse({ error: 'Database write failed' }, 500);
      }
      return jsonResponse({ error: 'not found' }, 404);
    }) as typeof fetch;

    renderPage();
    await screen.findByText('My Campaign');
    await user.click(screen.getByRole('button', { name: 'Edit' }));
    await user.click(screen.getByTestId('status-option-active'));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Database write failed');
    });
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Edit Campaign' })).toBeInTheDocument();
  });

  it('T4.3: creating a new campaign via New Campaign -> Create Campaign POSTs, refreshes list, and closes editor', async () => {
    const created = { ...MOCK_CAMPAIGN, id: 'camp-2', name: 'Curse of Strahd', status: 'planning' as const };
    let list = [MOCK_CAMPAIGN];

    global.fetch = jest.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = input.toString();
      if (url === '/api/campaigns' && init?.method === 'POST') {
        list = [...list, created];
        return jsonResponse(created, 201);
      }
      if (url === '/api/campaigns') return jsonResponse(list);
      if (url === '/api/campaigns/global') return jsonResponse([]);
      if (url === '/api/parties') return jsonResponse([]);
      if (url === '/api/characters') return jsonResponse([]);
      return jsonResponse({ error: 'not found' }, 404);
    }) as typeof fetch;

    renderPage();
    await screen.findByText('My Campaign');

    await user.click(screen.getAllByRole('button', { name: 'New Campaign' })[0]);
    await user.type(screen.getByLabelText('Campaign Name *'), 'Curse of Strahd');
    await user.click(screen.getByTestId('status-option-planning'));
    await user.click(screen.getByRole('button', { name: 'Create Campaign' }));

    await waitFor(() => {
      expect(screen.queryByRole('heading', { level: 2, name: 'Create Campaign' })).not.toBeInTheDocument();
    });
    expect(await screen.findByText('Curse of Strahd')).toBeInTheDocument();
  });
});
