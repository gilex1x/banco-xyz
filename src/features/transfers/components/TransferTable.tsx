import { ArrowPathIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { Button } from '@/shared/components/Button';
import type { Transaction } from '@/api/types';

interface TransferTableProps {
  transfers: Transaction[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

const formatCurrency = (value: number, currency: string): string => {
  try {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
    }).format(value);
  } catch {
    return `${currency} ${value.toLocaleString('es-CO', { minimumFractionDigits: 2 })}`;
  }
};

/**
 * Responsive transfer list table styled after the Next.js Dashboard invoices table.
 */
export const TransferTable = ({
  transfers,
  isLoading,
  error,
  onRetry,
}: TransferTableProps) => {
  if (isLoading) {
    return (
      <div
        role="status"
        aria-label="Cargando transferencias"
        className="rounded-lg bg-gray-50 p-4 space-y-3"
      >
        {[1, 2, 3].map((row) => (
          <div key={row} className="h-12 w-full animate-pulse rounded-md bg-gray-200" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-lg bg-gray-50 p-8 text-center">
        <div className="flex items-center gap-2 text-sm text-red-600">
          <ExclamationTriangleIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
          <p role="alert">{error}</p>
        </div>
        <Button type="button" variant="secondary" onClick={onRetry} className="gap-2">
          <ArrowPathIcon className="h-4 w-4" aria-hidden="true" />
          <span>Reintentar</span>
        </Button>
      </div>
    );
  }

  if (transfers.length === 0) {
    return (
      <div className="rounded-lg bg-gray-50 p-8 text-center text-sm text-gray-500">
        No se encontraron transferencias.
      </div>
    );
  }

  return (
    <div className="flow-root">
      <div className="inline-block min-w-full align-middle">
        <div className="rounded-lg bg-gray-50 p-2 md:pt-0">
          <ul className="space-y-2 md:hidden" aria-label="Lista de transferencias">
            {transfers.map((transfer, index) => (
              <li
                key={`${transfer.payeer.document}-${transfer.date}-${index}`}
                className="w-full rounded-md bg-white p-4"
              >
                <article>
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <div>
                      <p className="font-medium text-gray-900">{transfer.payeer.name}</p>
                      <p className="text-xs text-gray-500">Doc: {transfer.payeer.document}</p>
                    </div>
                    <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-medium text-blue-600">
                      {transfer.currency}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-3">
                    <p className="text-lg font-semibold text-gray-900">
                      {formatCurrency(transfer.value, transfer.currency)}
                    </p>
                    <time dateTime={transfer.date} className="text-sm text-gray-500">
                      {transfer.date}
                    </time>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          <table className="hidden min-w-full text-gray-900 md:table">
            <caption className="sr-only">Historial de transferencias realizadas</caption>
            <thead className="rounded-lg text-left text-sm font-normal">
              <tr>
                <th scope="col" className="px-4 py-5 font-medium sm:pl-6">
                  Destinatario
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Documento
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Monto
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Fecha
                </th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {transfers.map((transfer, index) => (
                <tr
                  key={`${transfer.payeer.document}-${transfer.date}-${index}`}
                  className="w-full border-b border-gray-100 py-3 text-sm last-of-type:border-none"
                >
                  <td className="whitespace-nowrap py-3 pl-6 pr-3 font-medium text-gray-900">
                    {transfer.payeer.name}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-gray-500">
                    {transfer.payeer.document}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 font-semibold text-gray-900">
                    {formatCurrency(transfer.value, transfer.currency)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-gray-500">
                    <time dateTime={transfer.date}>{transfer.date}</time>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
