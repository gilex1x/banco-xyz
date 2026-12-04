import { useState, type FormEvent } from 'react';
import {
  ArrowRightIcon,
  AtSymbolIcon,
  ExclamationCircleIcon,
  KeyIcon,
} from '@heroicons/react/24/outline';
import { Button } from '@/shared/components/Button';
import { Input } from '@/shared/components/Input';
import type { LoginRequest } from '@/api/types';

interface LoginFormProps {
  onSubmit: (credentials: LoginRequest) => Promise<void>;
}

/**
 * Email and password login form styled after the Next.js Dashboard auth card.
 */
export const LoginForm = ({ onSubmit }: LoginFormProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const errors: { email?: string; password?: string } = {};
    if (!email.trim()) {
      errors.email = 'Ingresa tu correo electrónico.';
    }
    if (!password.trim()) {
      errors.password = 'Ingresa tu contraseña.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({ email: email.trim(), password });
    } catch {
      setSubmitError('Credenciales inválidas. Verifica tu correo y contraseña.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <div className="flex-1 rounded-lg bg-gray-50 px-6 pb-4 pt-8">
        <h1 className="font-display mb-4 text-2xl text-gray-900">
          Inicia sesión para continuar
        </h1>

        <div className="space-y-4">
          <Input
            label="Correo electrónico"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="usuario@topaz.com"
            icon={AtSymbolIcon}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={fieldErrors.email}
            required
          />

          <Input
            label="Contraseña"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Ingresa tu contraseña"
            icon={KeyIcon}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={fieldErrors.password}
            required
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 w-full justify-between"
        >
          <span>{isSubmitting ? 'Ingresando...' : 'Iniciar sesión'}</span>
          <ArrowRightIcon className="h-5 w-5 text-gray-50" aria-hidden="true" />
        </Button>

        <div
          className="flex min-h-8 items-end space-x-1 pt-2"
          aria-live="polite"
          aria-atomic="true"
        >
          {submitError && (
            <div className="flex items-center gap-1.5 text-sm text-red-600">
              <ExclamationCircleIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <p role="alert">{submitError}</p>
            </div>
          )}
        </div>
      </div>
    </form>
  );
};
