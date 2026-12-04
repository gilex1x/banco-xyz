import { useCallback, useEffect, useRef, useState } from 'react';
import { balanceService } from '@/features/balance/balanceService';
import type { BalanceResponse } from '@/api/types';

interface UseBalanceResult {
  balance: BalanceResponse | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Fetches and manages the current user's account balance.
 */
export const useBalance = (): UseBalanceResult => {
  const [balance, setBalance] = useState<BalanceResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const isMountedRef = useRef(true);

  const fetchBalance = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await balanceService.getBalance();
      if (isMountedRef.current) {
        setBalance(data);
      }
    } catch (err) {
      if (isMountedRef.current) {
        const message = err instanceof Error ? err.message : 'Error al obtener el saldo';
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
    void fetchBalance();

    return () => {
      isMountedRef.current = false;
    };
  }, [fetchBalance]);

  return { balance, isLoading, error, refetch: fetchBalance };
};
