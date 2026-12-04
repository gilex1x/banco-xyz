import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  ArrowsRightLeftIcon,
  HomeIcon,
  PaperAirplaneIcon,
  PowerIcon,
} from '@heroicons/react/24/outline';
import { BancoLogo } from '@/shared/components/BancoLogo';
import { useAuth } from '@/features/auth/context/authContext';

const NAV_ITEMS = [
  { name: 'Inicio', to: '/balance', icon: HomeIcon },
  { name: 'Transferencias', to: '/transfer', icon: ArrowsRightLeftIcon },
  { name: 'Nueva Transferencia', to: '/transfer/new', icon: PaperAirplaneIcon },
];

/**
 * Shared dashboard shell with responsive sidebar navigation and sign-out action.
 */
export const DashboardLayout = () => {
  const { logout } = useAuth();

  return (
    <div className="flex min-h-screen flex-col md:h-screen md:flex-row md:overflow-hidden">
      <aside aria-label="Barra lateral" className="w-full flex-none md:w-64">
        <div className="flex h-full flex-col px-3 py-4 md:px-2">
          <Link
            to="/balance"
            aria-label="Ir al panel principal — BancoXYZ"
            className="mb-2 flex h-20 items-end justify-start rounded-md bg-blue-600 p-4 md:h-40"
          >
            <BancoLogo compact />
          </Link>

          <div className="flex grow flex-row justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2">
            <nav aria-label="Navegación principal" className="flex grow md:flex-none">
              <ul className="flex w-full flex-row justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2">
                {NAV_ITEMS.map(({ name, to, icon: Icon }) => (
                  <li key={to} className="flex grow md:flex-none">
                    <NavLink
                      to={to}
                      end
                      className={({ isActive }) =>
                        `flex h-[48px] w-full items-center justify-center gap-2 rounded-md p-3 text-sm font-medium transition-colors md:justify-start md:p-2 md:px-3 ${
                          isActive
                            ? 'bg-sky-100 text-blue-600'
                            : 'bg-gray-50 text-gray-700 hover:bg-sky-100 hover:text-blue-600'
                        }`
                      }
                    >
                      <Icon className="w-6 shrink-0" aria-hidden="true" />
                      <span className="hidden md:block">{name}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div
              className="hidden h-auto w-full grow rounded-md bg-gray-50 md:block"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={logout}
              className="flex h-[48px] grow cursor-pointer items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium text-gray-700 transition-colors hover:bg-sky-100 hover:text-blue-600 md:w-full md:flex-none md:justify-start md:p-2 md:px-3"
            >
              <PowerIcon className="w-6 shrink-0" aria-hidden="true" />
              <span className="hidden md:block">Cerrar sesión</span>
            </button>
          </div>
        </div>
      </aside>

      <main className="grow p-6 md:overflow-y-auto md:p-12">
        <Outlet />
      </main>
    </div>
  );
};
