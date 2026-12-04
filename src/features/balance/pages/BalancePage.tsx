import { Link } from 'react-router-dom';
import { ArrowsRightLeftIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import { useAuth } from '@/features/auth/context/authContext';
import { BalanceCard } from '@/features/balance/components/BalanceCard';
import { useBalance } from '@/features/balance/hooks/useBalance';

export const BalancePage = () => {
  const { user } = useAuth();
  const { balance, isLoading, error, refetch } = useBalance();

  return (
    <section aria-labelledby="balance-page-title" className="w-full">
      <header className="mb-6">
        <h1
          id="balance-page-title"
          className="font-display text-xl text-gray-900 md:text-2xl"
        >
          Panel Principal
        </h1>
        {user?.name && (
          <p className="mt-1 text-sm text-gray-500">
            Bienvenido, <span className="font-medium text-gray-700">{user.name}</span>
          </p>
        )}
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <BalanceCard
          balance={balance}
          isLoading={isLoading}
          error={error}
          onRetry={() => void refetch()}
        />

        <article
          aria-labelledby="account-holder-title"
          className="rounded-xl bg-gray-50 p-2 shadow-sm"
        >
          <header className="flex items-center gap-2 p-4">
            <UserCircleIcon className="h-5 w-5 text-gray-700" aria-hidden="true" />
            <h2 id="account-holder-title" className="text-sm font-medium text-gray-700">
              Titular de la cuenta
            </h2>
          </header>
          <div className="rounded-xl bg-white px-4 py-8 text-center">
            <p className="truncate text-lg font-semibold text-gray-900">
              {user?.name ?? 'Usuario BancoXYZ'}
            </p>
            {user?.email && (
              <p className="mt-1 truncate text-xs text-gray-500">{user.email}</p>
            )}
          </div>
        </article>

        <article
          aria-labelledby="movements-card-title"
          className="rounded-xl bg-gray-50 p-2 shadow-sm"
        >
          <header className="flex items-center gap-2 p-4">
            <ArrowsRightLeftIcon className="h-5 w-5 text-gray-700" aria-hidden="true" />
            <h2 id="movements-card-title" className="text-sm font-medium text-gray-700">
              Movimientos
            </h2>
          </header>
          <div className="flex flex-col items-center justify-center rounded-xl bg-white px-4 py-6 text-center">
            <p className="mb-3 text-xs text-gray-500">
              Consulta tu historial de transferencias realizadas.
            </p>
            <Link
              to="/transfer"
              className="inline-flex h-10 items-center rounded-lg bg-blue-500 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-400"
            >
              Ver transferencias
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
};
