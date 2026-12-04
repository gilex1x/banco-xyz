import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { TransferPage } from './TransferPage';
import { useTransfers } from '@/features/transfers/hooks/useTransfers';
import type { Transaction } from '@/api/types';

jest.mock('@/features/transfers/hooks/useTransfers', () => ({
  useTransfers: jest.fn(),
}));

describe('TransferPage', () => {
  const mockUseTransfers = useTransfers as jest.Mock;

  const sampleTransfers: Transaction[] = [
    {
      value: 250,
      date: '2026-12-01',
      currency: 'USD',
      payeer: { document: '111111', name: 'Alejo Topaz' },
    },
    {
      value: 500,
      date: '2026-12-02',
      currency: 'USD',
      payeer: { document: '222222', name: 'Wilson Topaz' },
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseTransfers.mockReturnValue({
      transfers: sampleTransfers,
      isLoading: false,
      error: null,
      refetch: jest.fn(),
    });
  });

  it('renders transfers list and filters by recipient, amount, and date', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <TransferPage />
      </MemoryRouter>
    );

    expect(screen.getAllByText('Alejo Topaz').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Wilson Topaz').length).toBeGreaterThan(0);

    await user.type(screen.getByPlaceholderText(/buscar por destinatario/i), 'Alejo');
    expect(screen.getAllByText('Alejo Topaz').length).toBeGreaterThan(0);
    expect(screen.queryByText('Wilson Topaz')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /limpiar filtros/i }));
    expect(screen.getAllByText('Wilson Topaz').length).toBeGreaterThan(0);

    await user.type(screen.getByPlaceholderText(/filtrar por monto/i), '500');
    expect(screen.queryByText('Alejo Topaz')).not.toBeInTheDocument();
    expect(screen.getAllByText('Wilson Topaz').length).toBeGreaterThan(0);

    await user.click(screen.getByRole('button', { name: /limpiar filtros/i }));
    await user.type(screen.getByLabelText(/filtrar por fecha/i), '2026-12-01');
    expect(screen.getAllByText('Alejo Topaz').length).toBeGreaterThan(0);
    expect(screen.queryByText('Wilson Topaz')).not.toBeInTheDocument();
  });
});
