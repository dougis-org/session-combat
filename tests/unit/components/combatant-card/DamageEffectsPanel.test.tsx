import React from 'react';
import { render, screen } from '@testing-library/react';
import { DamageEffectsPanel } from '@/lib/components/combatant-card/DamageEffectsPanel';

function renderPanel(extra: { conditionImmunities?: string[] } = {}, props: Record<string, unknown> = {}) {
  return render(
    <DamageEffectsPanel
      activeEffects={[]}
      statImmunities={[]}
      statResistances={[]}
      statVulnerabilities={[]}
      selectedDamageType=""
      onUpdate={jest.fn()}
      {...extra}
      {...props}
    />
  );
}

describe('DamageEffectsPanel — condition immunity chips', () => {
  test('renders one chip per condition immunity', () => {
    renderPanel({ conditionImmunities: ['poisoned', 'charmed'] });
    const chips = screen.getAllByTestId('condition-immunity-chip');
    expect(chips).toHaveLength(2);
    expect(chips[0]).toHaveTextContent('poisoned');
    expect(chips[1]).toHaveTextContent('charmed');
  });

  test('renders nothing when undefined or empty, leaving damage chips intact', () => {
    const { rerender } = renderPanel({}, { statImmunities: ['fire'] });
    expect(screen.queryByTestId('condition-immunity-chip')).not.toBeInTheDocument();
    expect(screen.getByText(/IMM: fire/)).toBeInTheDocument();
    rerender(
      <DamageEffectsPanel
        activeEffects={[]}
        statImmunities={['fire']}
        statResistances={[]}
        statVulnerabilities={[]}
        selectedDamageType=""
        onUpdate={jest.fn()}
        conditionImmunities={[]}
      />
    );
    expect(screen.queryByTestId('condition-immunity-chip')).not.toBeInTheDocument();
    expect(screen.getByText(/IMM: fire/)).toBeInTheDocument();
  });

  test('collapses duplicates (case-insensitive) and blanks, keeping first spelling', () => {
    renderPanel({ conditionImmunities: ['Poisoned', 'poisoned', ' ', ''] });
    const chips = screen.getAllByTestId('condition-immunity-chip');
    expect(chips).toHaveLength(1);
    expect(chips[0]).toHaveTextContent('Poisoned');
  });
});
