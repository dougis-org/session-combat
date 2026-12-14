import React from 'react';
import { render, screen } from '@testing-library/react';
import { FieldCounter } from '@/lib/components/ChapterGuide/FieldCounter';

describe('FieldCounter', () => {
  it('T1: renders "{count} / {max}" in neutral styling at or below max and omits aria-live', () => {
    const { rerender } = render(<FieldCounter id="title-counter" count={42} max={200} />);
    const counter = screen.getByText('42 / 200');
    expect(counter).toHaveAttribute('id', 'title-counter');
    expect(counter).not.toHaveAttribute('aria-live');
    expect(counter.className).toMatch(/text-gray-/);
    expect(counter.className).not.toMatch(/text-red-/);

    rerender(<FieldCounter id="title-counter" count={200} max={200} />);
    const atMax = screen.getByText('200 / 200');
    expect(atMax.className).toMatch(/text-gray-/);
    expect(atMax.className).not.toMatch(/text-red-/);
  });

  it('T2: switches to red styling when count exceeds max', () => {
    render(<FieldCounter id="text-counter" count={5001} max={5000} />);
    const counter = screen.getByText('5001 / 5000');
    expect(counter).toHaveAttribute('id', 'text-counter');
    expect(counter).not.toHaveAttribute('aria-live');
    expect(counter.className).toMatch(/text-red-/);
  });
});
