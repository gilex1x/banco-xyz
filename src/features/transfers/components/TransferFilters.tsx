import {
  CalendarIcon,
  CurrencyDollarIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { Button } from '@/shared/components/Button';

export interface TransferFilterValues {
  recipient: string;
  amount: string;
  date: string;
}

interface TransferFiltersProps {
  filters: TransferFilterValues;
  onChange: (next: TransferFilterValues) => void;
  onReset: () => void;
}

/**
 * Filter bar for narrowing transfers by recipient name, amount, and date.
 */
export const TransferFilters = ({
  filters,
  onChange,
  onReset,
}: TransferFiltersProps) => {
  const hasActiveFilters = Boolean(filters.recipient || filters.amount || filters.date);

  return (
    <section
      role="search"
      aria-label="Filtrar transferencias"
      className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-4"
    >
      <div className="relative">
        <label htmlFor="filter-recipient" className="sr-only">
          Filtrar por destinatario
        </label>
        <input
          id="filter-recipient"
          type="text"
          value={filters.recipient}
          onChange={(e) => onChange({ ...filters, recipient: e.target.value })}
          placeholder="Buscar por destinatario..."
          className="peer block w-full rounded-md border border-gray-200 bg-white py-[9px] pl-10 pr-3 text-sm outline-2 placeholder:text-gray-500 focus:outline-blue-500"
        />
        <MagnifyingGlassIcon
          className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900"
          aria-hidden="true"
        />
      </div>

      <div className="relative">
        <label htmlFor="filter-amount" className="sr-only">
          Filtrar por monto
        </label>
        <input
          id="filter-amount"
          type="number"
          step="0.01"
          value={filters.amount}
          onChange={(e) => onChange({ ...filters, amount: e.target.value })}
          placeholder="Filtrar por monto..."
          className="peer block w-full rounded-md border border-gray-200 bg-white py-[9px] pl-10 pr-3 text-sm outline-2 placeholder:text-gray-500 focus:outline-blue-500"
        />
        <CurrencyDollarIcon
          className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900"
          aria-hidden="true"
        />
      </div>

      <div className="relative">
        <label htmlFor="filter-date" className="sr-only">
          Filtrar por fecha
        </label>
        <input
          id="filter-date"
          type="date"
          aria-label="Filtrar por fecha"
          value={filters.date}
          onChange={(e) => onChange({ ...filters, date: e.target.value })}
          className="peer block w-full rounded-md border border-gray-200 bg-white py-[9px] pl-10 pr-3 text-sm outline-2 placeholder:text-gray-500 focus:outline-blue-500"
        />
        <CalendarIcon
          className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900"
          aria-hidden="true"
        />
      </div>

      <Button
        type="button"
        variant="secondary"
        onClick={onReset}
        disabled={!hasActiveFilters}
        className="gap-2"
      >
        <XMarkIcon className="h-4 w-4" aria-hidden="true" />
        <span>Limpiar filtros</span>
      </Button>
    </section>
  );
};
