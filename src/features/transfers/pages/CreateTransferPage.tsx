import { Link, useNavigate } from 'react-router-dom';
import { CheckCircleIcon } from '@heroicons/react/24/outline';
import { TransactionStatus, type TransactionRequest } from '@/api/types';
import { useBalance } from '@/features/balance/hooks/useBalance';
import { TransferForm } from '@/features/transfers/components/TransferForm';
import { useCreateTransfer } from '@/features/transfers/hooks/useCreateTransfer';
import { Button } from '@/shared/components/Button';

export const CreateTransferPage = () => {
  const navigate = useNavigate();
  const { balance, isLoading: isBalanceLoading, refetch: refetchBalance } = useBalance();
  const { createTransfer, data, isLoading, error, reset } = useCreateTransfer();

  const isSuccess = data?.status === TransactionStatus.SUCCESS;

  const handleSubmit = async (payload: TransactionRequest) => {
    const result = await createTransfer(payload);
    if (result?.status === TransactionStatus.SUCCESS) {
      void refetchBalance();
    }
  };

  const handleCreateAnother = () => {
    reset();
    void refetchBalance();
  };

  return (
    <section aria-labelledby="create-transfer-title" className="w-full max-w-2xl">
      <header className="mb-6">
        <nav aria-label="Breadcrumb" className="flex text-xl md:text-2xl">
          <ol className="flex font-display">
            <li className="text-gray-500">
              <Link to="/transfer" className="hover:text-gray-700">
                Transferencias
              </Link>
              <span className="mx-3 inline-block" aria-hidden="true">
                /
              </span>
            </li>
            <li aria-current="page" className="text-gray-900">
              <h1 id="create-transfer-title" className="inline font-normal">
                Nueva transferencia
              </h1>
            </li>
          </ol>
        </nav>
      </header>

      {isSuccess ? (
        <section aria-live="polite" className="rounded-lg bg-gray-50 p-6">
          <div className="flex items-start gap-3 rounded-lg bg-white p-6 shadow-sm">
            <CheckCircleIcon
              className="h-7 w-7 shrink-0 text-green-600"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-base font-semibold text-gray-900">
                ¡Transferencia registrada con éxito!
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Tu operación ha sido procesada correctamente.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button type="button" onClick={() => navigate('/transfer')}>
                  Ver transferencias
                </Button>
                <Button type="button" variant="secondary" onClick={handleCreateAnother}>
                  Hacer otra transferencia
                </Button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <TransferForm
          onSubmit={handleSubmit}
          onCancel={() => navigate('/transfer')}
          isSubmitting={isLoading}
          submitError={
            error ??
            (data?.status === TransactionStatus.ERROR
              ? 'No se pudo completar la transferencia.'
              : null)
          }
          availableBalance={balance?.accountBalance}
          balanceCurrency={balance?.currency}
          isBalanceLoading={isBalanceLoading}
        />
      )}
    </section>
  );
};
