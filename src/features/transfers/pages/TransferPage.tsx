import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusIcon } from '@heroicons/react/24/outline';
import {
  TransferFilters,
  type TransferFilterValues,
} from '@/features/transfers/components/TransferFilters';
import { TransferTable } from '@/features/transfers/components/TransferTable';
import { useTransfers } from '@/features/transfers/hooks/useTransfers';

const INITIAL_FILTERS: TransferFilterValues = {
  recipient: '',
  amount: '',
  date: '',
};

export const TransferPage = () => {
  const { transfers, isLoading, error, refetch } = useTransfers();
  const [filters, setFilters] = useState<TransferFilterValues>(INITIAL_FILTERS);

  const filteredTransfers = useMemo(() => {
    const recipientQuery = filters.recipient.trim().toLowerCase();
    const amountQuery = filters.amount.trim();

    return transfers.filter((transfer) => {
      const matchesRecipient =
        !recipientQuery ||
        transfer.payeer.name.toLowerCase().includes(recipientQuery);

      const matchesAmount =
        !amountQuery || transfer.value === Number(amountQuery);

      const matchesDate = !filters.date || transfer.date === filters.date;

      return matchesRecipient && matchesAmount && matchesDate;
    });
  }, [transfers, filters]);

  return (
    <section aria-labelledby="transfers-page-title" className="w-full">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1
          id="transfers-page-title"
          className="font-display text-xl text-gray-900 md:text-2xl"
        >
          Transferencias
        </h1>
        <Link
          to="/transfer/new"
          className="flex h-10 items-center gap-2 rounded-lg bg-blue-500 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-400"
        >
          <span>Nueva transferencia</span>
          <PlusIcon className="h-5 w-5" aria-hidden="true" />
        </Link>
      </header>

      <TransferFilters
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(INITIAL_FILTERS)}
      />

      <TransferTable
        transfers={filteredTransfers}
        isLoading={isLoading}
        error={error}
        onRetry={() => void refetch()}
      />
    </section>
  );
};
