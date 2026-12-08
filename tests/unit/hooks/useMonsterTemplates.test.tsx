import React from 'react';
import { render, screen, waitFor, fireEvent, act } from '@testing-library/react';
import { useMonsterTemplates } from '@/app/monsters/useMonsterTemplates';

function Harness() {
  const { deleteTemplate, deleteDialog } = useMonsterTemplates();
  return (
    <div>
      <button onClick={() => deleteTemplate('m-1', 'user')}>delete-user</button>
      <button onClick={() => deleteTemplate('g-1', 'global')}>delete-global</button>
      {deleteDialog}
    </div>
  );
}

const deleteCalls = () =>
  (global.fetch as jest.Mock).mock.calls.filter(([, init]) => init?.method === 'DELETE');

describe('useMonsterTemplates delete confirmation', () => {
  beforeEach(() => {
    global.fetch = jest.fn(async () => ({
      ok: true,
      json: async () => [],
    })) as unknown as typeof fetch;
  });

  afterEach(() => jest.resetAllMocks());

  async function renderHarness() {
    await act(async () => {
      render(<Harness />);
    });
  }

  it('T5: deleteTemplate opens the dialog; confirm sends one DELETE to the mode-correct endpoint', async () => {
    await renderHarness();

    fireEvent.click(screen.getByText('delete-global'));
    expect(screen.getByText('Delete monster template?')).toBeInTheDocument();
    expect(screen.getByText('Are you sure you want to delete this monster template?')).toBeInTheDocument();
    expect(screen.getByTestId('confirm-dialog-confirm')).toHaveTextContent('Delete');
    expect(screen.getByTestId('confirm-dialog-cancel')).toHaveTextContent('Keep');
    expect(deleteCalls()).toHaveLength(0);

    fireEvent.click(screen.getByTestId('confirm-dialog-confirm'));
    await waitFor(() => expect(deleteCalls()).toHaveLength(1));
    expect(deleteCalls()[0][0]).toBe('/api/monsters/global/g-1');

    fireEvent.click(screen.getByText('delete-user'));
    fireEvent.click(screen.getByTestId('confirm-dialog-confirm'));
    await waitFor(() => expect(deleteCalls()).toHaveLength(2));
    expect(deleteCalls()[1][0]).toBe('/api/monsters/m-1');
  });

  it('T6: cancelling sends no DELETE', async () => {
    await renderHarness();

    fireEvent.click(screen.getByText('delete-user'));
    fireEvent.click(screen.getByTestId('confirm-dialog-cancel'));

    expect(screen.queryByTestId('confirm-dialog-confirm')).not.toBeInTheDocument();
    expect(deleteCalls()).toHaveLength(0);
  });
});
