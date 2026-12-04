import { useState, type FormEvent } from 'react';
import {
  CalendarDaysIcon,
  CurrencyDollarIcon,
  ExclamationCircleIcon,
  IdentificationIcon,
} from '@heroicons/react/24/outline';
import { Button } from '@/shared/components/Button';
import { Input } from '@/shared/components/Input';
import type { TransactionRequest } from '@/api/types';

interface TransferFormProps {
  onSubmit: (payload: TransactionRequest) => Promise<void>;
  onCancel: () => void;
  isSubmitting: boolean;
  submitError: string | null;
}

const getTodayISO = (): string => new Date().toISOString().split('T')[0];

/**
 * Form to perform an immediate transfer or schedule one for a future date.
 */
export const TransferForm = ({
  onSubmit,
  onCancel,
  isSubmitting,
  submitError,
}: TransferFormProps) => {
  const today = getTodayISO();
  const [payeerDocument, setPayeerDocument] = useState('');
  const [value, setValue] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [transferDate, setTransferDate] = useState(today);
  const [fieldErrors, setFieldErrors] = useState<{
    payeerDocument?: string;
    value?: string;
    transferDate?: string;
  }>({});

  const isScheduled = transferDate > today;

  const validate = (): boolean => {
    const errors: {
      payeerDocument?: string;
      value?: string;
      transferDate?: string;
    } = {};

    if (!payeerDocument.trim()) {
      errors.payeerDocument = 'Ingresa el documento del destinatario.';
    }

    const numericValue = Number(value);
    if (!value || Number.isNaN(numericValue) || numericValue <= 0) {
      errors.value = 'Ingresa un monto válido mayor a 0.';
    }

    if (!transferDate) {
      errors.transferDate = 'Selecciona una fecha de transferencia.';
    } else if (transferDate < today) {
      errors.transferDate = 'La fecha no puede ser anterior a hoy.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) {
      return;
    }

    await onSubmit({
      payeerDocument: payeerDocument.trim(),
      value: Number(value),
      currency,
      transferDate,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="rounded-md bg-gray-50 p-4 md:p-6">
        <div className="space-y-4">
          <Input
            label="Documento del destinatario"
            name="payeerDocument"
            type="text"
            placeholder="Ej. 123456789"
            icon={IdentificationIcon}
            value={payeerDocument}
            onChange={(e) => setPayeerDocument(e.target.value)}
            error={fieldErrors.payeerDocument}
            required
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <Input
                label="Monto"
                name="value"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="0.00"
                icon={CurrencyDollarIcon}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                error={fieldErrors.value}
                required
              />
            </div>

            <div>
              <label
                htmlFor="currency"
                className="mb-2 block text-xs font-medium text-gray-900"
              >
                Moneda
              </label>
              <select
                id="currency"
                name="currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="block w-full rounded-md border border-gray-200 bg-white px-3 py-[9px] text-sm text-gray-900 outline-2 focus:outline-blue-500"
              >
                <option value="USD">USD</option>
                <option value="COP">COP</option>
                <option value="EUR">EUR</option>
              </select>
            </div>
          </div>

          <div>
            <Input
              label="Fecha de transferencia"
              name="transferDate"
              type="date"
              min={today}
              icon={CalendarDaysIcon}
              value={transferDate}
              onChange={(e) => setTransferDate(e.target.value)}
              error={fieldErrors.transferDate}
              required
            />
            {isScheduled && !fieldErrors.transferDate && (
              <p className="mt-1.5 text-xs font-medium text-blue-600">
                Transferencia programada para el {transferDate}.
              </p>
            )}
          </div>
        </div>

        {submitError && (
          <div className="mt-4 flex items-center gap-2 text-sm text-red-600">
            <ExclamationCircleIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
            <p role="alert">{submitError}</p>
          </div>
        )}
      </div>

      <div className="mt-6 flex justify-end gap-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? 'Procesando...'
            : isScheduled
              ? 'Programar transferencia'
              : 'Realizar transferencia'}
        </Button>
      </div>
    </form>
  );
};
