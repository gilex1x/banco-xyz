import { useCallback, useEffect, useRef, useState } from 'react';
import { transferService } from '@/features/transfers/transferService';
import type { TransactionListResponse } from '@/api/types';

interface UseTransfersResult {
  transfers: TransactionListResponse;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Fetches and manages the list of user transfers.
 */
export const useTransfers = (): UseTransfersResult => {
  const [transfers, setTransfers] = useState<TransactionListResponse>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const isMountedRef = useRef(true);

  const fetchTransfers = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await transferService.listTransfers();
      if (isMountedRef.current) {
        setTransfers(data);
      }
    } catch (err) {
      if (isMountedRef.current) {
        const message = err instanceof Error ? err.message : 'Error al obtener las transferencias';
        setError(message);
      }
    } finally {
      if (isMountedRef.current) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    void fetchTransfers();

    return () => {
      isMountedRef.current = false;
    };
  }, [fetchTransfers]);

  return { transfers, isLoading, error, refetch: fetchTransfers };
};
