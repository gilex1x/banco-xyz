import { act, renderHook, waitFor } from '@testing-library/react';
import { useTransfers } from './useTransfers';
import { transferService } from '@/features/transfers/transferService';
import type { TransactionListResponse } from '@/api/types';

jest.mock('@/features/transfers/transferService', () => ({
  transferService: {
    listTransfers: jest.fn(),
  },
}));

describe('useTransfers', () => {
  const mockTransfers: TransactionListResponse = [
    {
      value: 250,
      date: '2026-12-01',
      currency: 'USD',
      payeer: {
        document: '12345678',
        name: 'Alejo Topaz',
      },
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches transfers on mount and updates state', async () => {
    (transferService.listTransfers as jest.Mock).mockResolvedValueOnce(mockTransfers);

    const { result } = renderHook(() => useTransfers());

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.transfers).toEqual(mockTransfers);
    expect(result.current.error).toBeNull();
    expect(transferService.listTransfers).toHaveBeenCalledTimes(1);
  });

  it('sets error when fetching transfers fails', async () => {
    (transferService.listTransfers as jest.Mock).mockRejectedValueOnce(
      new Error('Failed to list transfers')
    );

    const { result } = renderHook(() => useTransfers());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.transfers).toEqual([]);
    expect(result.current.error).toBe('Failed to list transfers');
  });

  it('refetches transfers when refetch is called', async () => {
    const updatedTransfers: TransactionListResponse = [
      ...mockTransfers,
      {
        value: 500,
        date: '2026-12-02',
        currency: 'USD',
        payeer: { document: '87654321', name: 'Wilson Topaz' },
      },
    ];
    (transferService.listTransfers as jest.Mock)
      .mockResolvedValueOnce(mockTransfers)
      .mockResolvedValueOnce(updatedTransfers);

    const { result } = renderHook(() => useTransfers());

    await waitFor(() => {
      expect(result.current.transfers).toEqual(mockTransfers);
    });

    await act(async () => {
      await result.current.refetch();
    });

    expect(result.current.transfers).toEqual(updatedTransfers);
    expect(transferService.listTransfers).toHaveBeenCalledTimes(2);
  });
});
