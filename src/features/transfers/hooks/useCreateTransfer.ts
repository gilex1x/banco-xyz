import { useCallback, useState } from 'react';
import { transferService } from '@/features/transfers/transferService';
import type { CreateTransactionResponse, TransactionRequest } from '@/api/types';

interface UseCreateTransferResult {
  createTransfer: (transaction: TransactionRequest) => Promise<CreateTransactionResponse | null>;
  data: CreateTransactionResponse | null;
  isLoading: boolean;
  error: string | null;
  reset: () => void;
}

/**
 * Handles creating or scheduling a bank transfer.
 */
export const useCreateTransfer = (): UseCreateTransferResult => {
  const [data, setData] = useState<CreateTransactionResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const createTransfer = useCallback(
    async (transaction: TransactionRequest): Promise<CreateTransactionResponse | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await transferService.createTransfer(transaction);
        setData(response);
        return response;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Error al realizar la transferencia';
        setError(message);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const reset = useCallback(() => {
    setData(null);
    setError(null);
  }, []);

  return { createTransfer, data, isLoading, error, reset };
};
