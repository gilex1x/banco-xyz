import { act, renderHook, waitFor } from '@testing-library/react';
import { useBalance } from './useBalance';
import { balanceService } from '@/features/balance/balanceService';
import type { BalanceResponse } from '@/api/types';

jest.mock('@/features/balance/balanceService', () => ({
  balanceService: {
    getBalance: jest.fn(),
  },
}));

describe('Test useBalance hooks', () => {
  const mockBalance: BalanceResponse = {
    currency: 'USD',
    accountBalance: 1500,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches balance on mount and updates state', async () => {
    (balanceService.getBalance as jest.Mock).mockResolvedValueOnce(mockBalance);

    const { result } = renderHook(() => useBalance());

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.balance).toEqual(mockBalance);
    expect(result.current.error).toBeNull();
    expect(balanceService.getBalance).toHaveBeenCalledTimes(1);
  });

  it('sets error when fetching balance fails', async () => {
    (balanceService.getBalance as jest.Mock).mockRejectedValueOnce(
      new Error('Failed to get balance')
    );

    const { result } = renderHook(() => useBalance());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.balance).toBeNull();
    expect(result.current.error).toBe('Failed to get balance');
  });

  it('refetches balance when refetch is called', async () => {
    const updatedBalance: BalanceResponse = { currency: 'USD', accountBalance: 2000 };
    (balanceService.getBalance as jest.Mock)
      .mockResolvedValueOnce(mockBalance)
      .mockResolvedValueOnce(updatedBalance);

    const { result } = renderHook(() => useBalance());

    await waitFor(() => {
      expect(result.current.balance).toEqual(mockBalance);
    });

    await act(async () => {
      await result.current.refetch();
    });

    expect(result.current.balance).toEqual(updatedBalance);
    expect(balanceService.getBalance).toHaveBeenCalledTimes(2);
  });
});
