import React from 'react';
import { render, screen } from '@testing-library/react';
import { useUnsavedChangesGuard } from '@/lib/hooks/useUnsavedChangesGuard';

const mockPush = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
}));

function Harness({
  dirty,
  onBlockedNavigation,
}: {
  dirty: boolean;
  onBlockedNavigation: (proceed: () => void) => void;
}) {
  useUnsavedChangesGuard(dirty, { onBlockedNavigation });
  return (
    <div>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/campaigns/c1?tab=chat#top">Same origin</a>
      <a href="/campaigns/c1" target="_blank" rel="noopener noreferrer">
        New tab
      </a>
      <a href="/files/map.png" download>
        Download
      </a>
      <a href="https://example.com/external">External</a>
      <a href="#section-2">Hash only</a>
    </div>
  );
}

beforeEach(() => {
  jest.clearAllMocks();
});

describe('useUnsavedChangesGuard', () => {
  it('T9: registers beforeunload only when dirty=true, sets preventDefault/returnValue, and cleans up on clean/unmount', () => {
    const onBlocked = jest.fn();
    const { rerender, unmount } = render(
      <Harness dirty={false} onBlockedNavigation={onBlocked} />,
    );

    const cleanEvent = new Event('beforeunload', { cancelable: true }) as BeforeUnloadEvent;
    window.dispatchEvent(cleanEvent);
    expect(cleanEvent.defaultPrevented).toBe(false);

    rerender(<Harness dirty={true} onBlockedNavigation={onBlocked} />);
    const dirtyEvent = new Event('beforeunload', { cancelable: true }) as BeforeUnloadEvent;
    Object.defineProperty(dirtyEvent, 'returnValue', { writable: true, value: undefined });
    window.dispatchEvent(dirtyEvent);
    expect(dirtyEvent.defaultPrevented).toBe(true);
    expect(dirtyEvent.returnValue).toBe('');

    rerender(<Harness dirty={false} onBlockedNavigation={onBlocked} />);
    const afterCleanEvent = new Event('beforeunload', { cancelable: true }) as BeforeUnloadEvent;
    window.dispatchEvent(afterCleanEvent);
    expect(afterCleanEvent.defaultPrevented).toBe(false);

    rerender(<Harness dirty={true} onBlockedNavigation={onBlocked} />);
    unmount();
    const afterUnmountEvent = new Event('beforeunload', { cancelable: true }) as BeforeUnloadEvent;
    window.dispatchEvent(afterUnmountEvent);
    expect(afterUnmountEvent.defaultPrevented).toBe(false);
  });

  it('T10: intercepts primary click on same-origin <a href> while dirty and navigates via router.push on proceed()', () => {
    let proceedFn: (() => void) | undefined;
    const onBlocked = jest.fn((proceed: () => void) => {
      proceedFn = proceed;
    });
    const bubbleSpy = jest.fn();

    render(
      <div onClick={bubbleSpy}>
        <Harness dirty={true} onBlockedNavigation={onBlocked} />
      </div>,
    );

    const link = screen.getByRole('link', { name: 'Same origin' });
    const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    link.dispatchEvent(clickEvent);

    expect(clickEvent.defaultPrevented).toBe(true);
    expect(bubbleSpy).not.toHaveBeenCalled();
    expect(onBlocked).toHaveBeenCalledTimes(1);
    expect(mockPush).not.toHaveBeenCalled();

    proceedFn!();
    expect(mockPush).toHaveBeenCalledWith('/campaigns/c1?tab=chat#top');
  });

  it('T11: does not intercept modified clicks or non-primary mouse buttons', () => {
    const onBlocked = jest.fn();
    render(<Harness dirty={true} onBlockedNavigation={onBlocked} />);
    const link = screen.getByRole('link', { name: 'Same origin' });

    const cases: MouseEventInit[] = [
      { button: 0, ctrlKey: true },
      { button: 0, metaKey: true },
      { button: 0, shiftKey: true },
      { button: 0, altKey: true },
      { button: 1 },
      { button: 2 },
    ];

    for (const init of cases) {
      const ev = new MouseEvent('click', { bubbles: true, cancelable: true, ...init });
      link.dispatchEvent(ev);
      expect(ev.defaultPrevented).toBe(false);
    }
    expect(onBlocked).not.toHaveBeenCalled();
  });

  it('T12: does not intercept target="_blank", download, cross-origin, or same-document #hash-only links', () => {
    const onBlocked = jest.fn();
    render(<Harness dirty={true} onBlockedNavigation={onBlocked} />);

    for (const name of ['New tab', 'Download', 'External', 'Hash only']) {
      const link = screen.getByRole('link', { name });
      const ev = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
      link.dispatchEvent(ev);
      expect(ev.defaultPrevented).toBe(false);
    }
    expect(onBlocked).not.toHaveBeenCalled();
  });

  it('T13: does not intercept link clicks when dirty=false', () => {
    const onBlocked = jest.fn();
    render(<Harness dirty={false} onBlockedNavigation={onBlocked} />);
    const link = screen.getByRole('link', { name: 'Same origin' });

    const ev = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    link.dispatchEvent(ev);
    expect(ev.defaultPrevented).toBe(false);
    expect(onBlocked).not.toHaveBeenCalled();
  });
});
