import { Link } from 'react-router-dom';
import {
  ArrowRightIcon,
  BanknotesIcon,
  CalendarDaysIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';
import { BancoLogo } from '@/shared/components/BancoLogo';

export const LandingPage = () => {
  return (
    <main className="flex min-h-screen flex-col p-6">
      <header className="flex h-20 shrink-0 items-end rounded-lg bg-blue-500 p-4 md:h-52">
        <BancoLogo />
      </header>

      <div className="mt-4 flex grow flex-col gap-4 md:flex-row">
        <section className="flex flex-col justify-center gap-6 rounded-lg bg-gray-50 px-6 py-10 md:w-2/5 md:px-20">
          <p className="font-display text-xl text-gray-800 md:text-3xl md:leading-normal">
            <strong>Bienvenido a BancoXYZ.</strong> Tu banca digital para consultar
            tu saldo, realizar transferencias y programar pagos.
          </p>
          <Link
            to="/login"
            className="flex items-center gap-5 self-start rounded-lg bg-blue-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-400 md:text-base"
          >
            <span>Iniciar sesión</span>
            <ArrowRightIcon className="w-5 md:w-6" aria-hidden="true" />
          </Link>
        </section>

        <section className="flex items-center justify-center rounded-lg bg-gray-50 p-6 md:w-3/5 md:px-16 md:py-12">
          <div className="grid w-full max-w-lg gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-white p-4 shadow-sm sm:col-span-2">
              <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
                <BanknotesIcon className="h-5 w-5 text-blue-600" aria-hidden="true" />
                <span>Control total de tu cuenta</span>
              </div>
              <p className="mt-3 font-display text-2xl font-semibold text-gray-900">
                Consulta tu saldo en tiempo real
              </p>
            </div>

            <div className="rounded-xl bg-white p-4 shadow-sm">
              <CalendarDaysIcon className="h-6 w-6 text-blue-600" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-gray-900">
                Transferencias programadas
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Envía dinero hoy o agenda para una fecha futura.
              </p>
            </div>

            <div className="rounded-xl bg-white p-4 shadow-sm">
              <ShieldCheckIcon className="h-6 w-6 text-blue-600" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-gray-900">
                Historial detallado
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Filtra tus movimientos por destinatario, monto y fecha.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
