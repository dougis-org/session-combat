jest.mock('@/lib/preferences/usePreferences', () => ({
  usePreferences: jest.fn(),
}));

jest.mock('@/lib/components/ProtectedRoute', () => ({
  ProtectedRoute: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

jest.mock('@/lib/components/NavBar', () => ({
  NavBar: () => <div data-testid="navbar">Mock NavBar</div>,
}));

import React from 'react';
import { render, screen } from '@testing-library/react';
import ProfilePage from '@/app/profile/page';
import { usePreferences } from '@/lib/preferences/usePreferences';
import { DEFAULT_PREFERENCES } from '@/lib/preferences/schema';

describe('ProfilePage layout (#909)', () => {
  beforeEach(() => {
    jest.mocked(usePreferences).mockReturnValue({
      preferences: DEFAULT_PREFERENCES,
      setPreference: jest.fn(),
    } as never);
  });

  it('renders no page-local NavBar (root layout owns it)', () => {
    render(<ProfilePage />);
    expect(screen.queryByTestId('navbar')).not.toBeInTheDocument();
  });

  it('does not use an h-screen wrapper', () => {
    const { container } = render(<ProfilePage />);
    expect(container.querySelector('.h-screen')).toBeNull();
  });
});
