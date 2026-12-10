import React from 'react';
import { render, screen } from '@testing-library/react';

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href }: { children: React.ReactNode; href: string }) =>
    React.createElement('a', { href }, children),
}));
jest.mock('@/lib/components/ProtectedRoute', () => ({
  ProtectedRoute: ({ children }: { children: React.ReactNode }) =>
    React.createElement(React.Fragment, null, children),
}));

const SPELL = {
  id: 's1', userId: 'u1', name: 'Bless', level: 1, concentration: true, school: 'Enchantment',
  description: 'd', castingTime: '1 action', range: '30 ft', duration: '1 minute',
  components: { verbal: true, somatic: true, material: false },
  createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
};

describe('SpellsPage concentration pill (#909)', () => {
  it('has a title tooltip explaining C', async () => {
    global.fetch = jest.fn(async (url: RequestInfo | URL) => {
      if (String(url).includes('/api/spells')) return { ok: true, json: async () => [SPELL] } as unknown as Response;
      return { ok: true, json: async () => ({}) } as unknown as Response;
    }) as typeof fetch;
    const { default: SpellsPage } = await import('@/app/spells/page');
    render(React.createElement(SpellsPage));
    await screen.findByText('Bless');
    expect(screen.getByTitle('Concentration')).toHaveTextContent('C');
  });
});
