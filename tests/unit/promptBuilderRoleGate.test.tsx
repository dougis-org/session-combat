import React from 'react';
import { act } from 'react';
import { createRoot, Root } from 'react-dom/client';

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) =>
    React.createElement('a', { href, ...props }, children),
}));

jest.mock('next/navigation', () => ({
  useParams: () => ({ id: 'campaign-abc' }),
}));

jest.mock('@/lib/components/ProtectedRoute', () => ({
  ProtectedRoute: ({ children }: { children: React.ReactNode }) =>
    React.createElement(React.Fragment, null, children),
}));

jest.mock('@/lib/hooks/useIsDM', () => ({
  useIsDM: jest.fn(),
}));

const mockUseCampaignContext = jest.fn();
jest.mock('@/lib/hooks/useCampaignContext', () => ({
  useCampaignContext: (id: string) => mockUseCampaignContext(id),
}));

import PromptBuilderPage from '@/app/campaigns/[id]/prompts/page';
import { useIsDM } from '@/lib/hooks/useIsDM';

const mockUseIsDM = jest.mocked(useIsDM);

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  mockUseCampaignContext.mockReset();
  mockUseCampaignContext.mockReturnValue({
    context: {
      campaign: { id: 'campaign-abc', name: 'Test Campaign', notes: 'secret' },
      chapter: null,
      parties: [],
      allMembers: [],
      characters: [],
    },
    loading: false,
    error: null,
  });
});

afterEach(() => {
  act(() => { root?.unmount(); });
  container.remove();
});

async function render() {
  await act(async () => {
    root = createRoot(container);
    root.render(React.createElement(PromptBuilderPage));
  });
}

describe('Prompt Builder role gate', () => {
  it('T5: blocks a player with a DM-only notice and never loads campaign context', async () => {
    mockUseIsDM.mockReturnValue({ isDM: false, loading: false, error: null });
    await render();

    expect(container.textContent).toContain('Prompt Builder is available to the Dungeon Master only');
    expect(container.textContent).not.toContain('Generate Prompt');
    expect(mockUseCampaignContext).not.toHaveBeenCalled();
    const back = container.querySelector('a[href="/campaigns/campaign-abc"]');
    expect(back).toBeTruthy();
  });

  it('does not render the builder or the notice while the role is loading', async () => {
    mockUseIsDM.mockReturnValue({ isDM: false, loading: true, error: null });
    await render();

    expect(container.textContent).not.toContain('Dungeon Master only');
    expect(container.textContent).not.toContain('Generate Prompt');
    expect(mockUseCampaignContext).not.toHaveBeenCalled();
  });

  it('T5: renders the builder for the DM', async () => {
    mockUseIsDM.mockReturnValue({ isDM: true, loading: false, error: null });
    await render();

    expect(container.textContent).toContain('Generate Prompt');
    expect(container.textContent).not.toContain('available to the Dungeon Master only');
    expect(mockUseCampaignContext).toHaveBeenCalledWith('campaign-abc');
  });
});
