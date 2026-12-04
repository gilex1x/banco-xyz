import { act, renderHook } from '@testing-library/react';
import { useCreateTransfer } from './useCreateTransfer';
import { transferService } from '@/features/transfers/transferService';
import { TransactionStatus, type TransactionRequest } from '@/api/types';

jest.mock('@/features/transfers/transferService', () => ({
  transferService: {
    createTransfer: jest.fn(),
  },
}));

describe('useCreateTransfer', () => {
  const payload: TransactionRequest = {
    value: 100,
    currency: 'USD',
    payeerDocument: '12345678',
    transferDate: '2026-12-05',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('creates a transfer successfully and updates data', async () => {
    const mockResponse = { status: TransactionStatus.SUCCESS };
    (transferService.createTransfer as jest.Mock).mockResolvedValueOnce(mockResponse);

    const { result } = renderHook(() => useCreateTransfer());

    let response;
    await act(async () => {
      response = await result.current.createTransfer(payload);
    });

    expect(response).toEqual(mockResponse);
    expect(result.current.data).toEqual(mockResponse);
    expect(result.current.error).toBeNull();
    expect(result.current.isLoading).toBe(false);
    expect(transferService.createTransfer).toHaveBeenCalledWith(payload);
  });

  it('sets error and returns null when transfer creation fails', async () => {
    (transferService.createTransfer as jest.Mock).mockRejectedValueOnce(
      new Error('Failed to create transfer')
    );

    const { result } = renderHook(() => useCreateTransfer());

    let response;
    await act(async () => {
      response = await result.current.createTransfer(payload);
    });

    expect(response).toBeNull();
    expect(result.current.data).toBeNull();
    expect(result.current.error).toBe('Failed to create transfer');
    expect(result.current.isLoading).toBe(false);
  });

  it('resets data and error when reset is called', async () => {
    const mockResponse = { status: TransactionStatus.SUCCESS };
    (transferService.createTransfer as jest.Mock).mockResolvedValueOnce(mockResponse);

    const { result } = renderHook(() => useCreateTransfer());

    await act(async () => {
      await result.current.createTransfer(payload);
    });

    expect(result.current.data).toEqual(mockResponse);

    act(() => {
      result.current.reset();
    });

    expect(result.current.data).toBeNull();
    expect(result.current.error).toBeNull();
  });
});
