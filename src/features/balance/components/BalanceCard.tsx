import { ArrowPathIcon, BanknotesIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { Button } from '@/shared/components/Button';
import type { BalanceResponse } from '@/api/types';

interface BalanceCardProps {
  balance: BalanceResponse | null;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

const formatAmount = (amount: number, currency: string): string => {
  try {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString('es-CO', { minimumFractionDigits: 2 })}`;
  }
};

/**
 * Displays the user's current account balance in an Acme-styled summary card.
 */
export const BalanceCard = ({
  balance,
  isLoading,
  error,
  onRetry,
}: BalanceCardProps) => {
  return (
    <article
      aria-labelledby="balance-card-title"
      className="rounded-xl bg-gray-50 p-2 shadow-sm"
    >
      <header className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <BanknotesIcon className="h-5 w-5 text-gray-700" aria-hidden="true" />
          <h2 id="balance-card-title" className="text-sm font-medium text-gray-700">
            Saldo disponible
          </h2>
        </div>
        {balance && (
          <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-medium text-blue-600">
            {balance.currency}
          </span>
        )}
      </header>

      <div className="truncate rounded-xl bg-white px-4 py-8 text-center">
        {isLoading && (
          <div
            role="status"
            aria-label="Cargando saldo"
            className="mx-auto h-9 w-44 animate-pulse rounded-md bg-gray-200"
          />
        )}

        {!isLoading && error && (
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-1.5 text-sm text-red-600">
              <ExclamationTriangleIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <p role="alert">{error}</p>
            </div>
            <Button type="button" variant="secondary" onClick={onRetry} className="gap-2">
              <ArrowPathIcon className="h-4 w-4" aria-hidden="true" />
              <span>Reintentar</span>
            </Button>
          </div>
        )}

        {!isLoading && !error && balance && (
          <p className="font-display text-3xl font-semibold text-gray-900">
            {formatAmount(balance.accountBalance, balance.currency)}
          </p>
        )}
      </div>
    </article>
  );
};
