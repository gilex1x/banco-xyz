import { Link } from 'react-router-dom';
import { BancoLogo } from '@/shared/components/BancoLogo';
import { LoginForm } from '@/features/auth/components/LoginForm';
import { useAuth } from '@/features/auth/context/authContext';

export const LoginPage = () => {
  const { login } = useAuth();

  return (
    <main className="flex min-h-screen items-center justify-center bg-white p-4">
      <div className="relative mx-auto flex w-full max-w-[400px] flex-col space-y-2.5 md:-mt-16">
        <header>
          <Link
            to="/"
            aria-label="Volver al inicio — BancoXYZ"
            className="flex h-20 w-full items-end rounded-lg bg-blue-500 p-3 md:h-36"
          >
            <BancoLogo compact />
          </Link>
        </header>
        <LoginForm onSubmit={login} />
      </div>
    </main>
  );
};
