import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { BalancePage } from './BalancePage';
import { useBalance } from '@/features/balance/hooks/useBalance';
import { useAuth } from '@/features/auth/context/authContext';

jest.mock('@/features/balance/hooks/useBalance', () => ({
  useBalance: jest.fn(),
}));
jest.mock('@/features/auth/context/authContext', () => ({
  useAuth: jest.fn(),
}));

describe('BalancePage', () => {
  const mockUseBalance = useBalance as jest.Mock;
  const mockUseAuth = useAuth as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseAuth.mockReturnValue({
      user: { id: 1, name: 'Gabriel Topaz', email: 'gabriel@topaz.com' },
      token: 'fake-token',
      isAuthenticated: true,
      login: jest.fn(),
      logout: jest.fn(),
    });
  });

  it('renders loading indicator while fetching balance', () => {
    mockUseBalance.mockReturnValue({
      balance: null,
      isLoading: true,
      error: null,
      refetch: jest.fn(),
    });

    render(
      <MemoryRouter>
        <BalancePage />
      </MemoryRouter>
    );

    expect(screen.getByRole('status', { name: /cargando saldo/i })).toBeInTheDocument();
  });

  it('renders formatted account balance and user details', () => {
    mockUseBalance.mockReturnValue({
      balance: { currency: 'USD', accountBalance: 2500 },
      isLoading: false,
      error: null,
      refetch: jest.fn(),
    });

    render(
      <MemoryRouter>
        <BalancePage />
      </MemoryRouter>
    );

    expect(screen.getByText(/gabriel topaz/i, { selector: 'span' })).toBeInTheDocument();
    expect(screen.getByText('USD')).toBeInTheDocument();
    expect(screen.getByText(/2\.500,00|2,500\.00/)).toBeInTheDocument();
  });

  it('renders error message and calls refetch on retry', async () => {
    const user = userEvent.setup();
    const refetch = jest.fn();
    mockUseBalance.mockReturnValue({
      balance: null,
      isLoading: false,
      error: 'No se pudo cargar el saldo',
      refetch,
    });

    render(
      <MemoryRouter>
        <BalancePage />
      </MemoryRouter>
    );

    expect(screen.getByRole('alert')).toHaveTextContent('No se pudo cargar el saldo');
    await user.click(screen.getByRole('button', { name: /reintentar/i }));
    expect(refetch).toHaveBeenCalledTimes(1);
  });
});
