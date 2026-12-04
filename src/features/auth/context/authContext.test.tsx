import { act, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { AuthProvider, useAuth } from './authContext';
import { authService } from '@/features/auth/autService';
import type { LoginRequest, LoginResponse } from '@/api/types';

jest.mock('@/features/auth/autService', () => ({
  authService: {
    login: jest.fn(),
    logout: jest.fn(),
  },
}));

const wrapper = ({ children }: { children: ReactNode }) => (
  <AuthProvider>{children}</AuthProvider>
);

describe('Test AuthContext cases:', () => {
  const credentials: LoginRequest = {
    email: 'gabriel@topaz.com',
    password: '1111',
  };

  const mockLoginResponse: LoginResponse = {
    token: 'fake-jwt-token',
    user: {
      id: 1,
      name: 'Gabriel Topaz',
      email: 'gabriel@topaz.com',
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('when wrapped in AuthProvider', () => {
    const renderAuthHook = () => renderHook(() => useAuth(), { wrapper });
    let result: ReturnType<typeof renderAuthHook>['result'];

    beforeEach(() => {
      ({ result } = renderAuthHook());
    });

    it('Context should be null for user and token, and isAuthenticated should be false', () => {
      expect(result.current.user).toBeNull();
      expect(result.current.token).toBeNull();
      expect(result.current.isAuthenticated).toBe(false);
    });

    it('Updates user, token and isAuthenticated on successful login', async () => {
      (authService.login as jest.Mock).mockResolvedValueOnce(mockLoginResponse);

      await act(async () => {
        await result.current.login(credentials);
      });

      expect(authService.login).toHaveBeenCalledWith(credentials);
      expect(result.current.token).toBe(mockLoginResponse.token);
      expect(result.current.user).toEqual(mockLoginResponse.user);
      expect(result.current.isAuthenticated).toBe(true);
    });

    it('Context does not update on failed login', async () => {
      (authService.login as jest.Mock).mockRejectedValueOnce(new Error('Failed to login'));

      await expect(
        act(async () => {
          await result.current.login(credentials);
        })
      ).rejects.toThrow('Failed to login');

      expect(result.current.token).toBeNull();
      expect(result.current.user).toBeNull();
      expect(result.current.isAuthenticated).toBe(false);
    });

    it('Clears user and token on logout', async () => {
      (authService.login as jest.Mock).mockResolvedValueOnce(mockLoginResponse);

      await act(async () => {
        await result.current.login(credentials);
      });
      expect(result.current.isAuthenticated).toBe(true);

      act(() => {
        result.current.logout();
      });

      expect(authService.logout).toHaveBeenCalledTimes(1);
      expect(result.current.token).toBeNull();
      expect(result.current.user).toBeNull();
      expect(result.current.isAuthenticated).toBe(false);
    });
  });

  it('throws an error when useAuth is used outside AuthProvider', () => {
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => renderHook(() => useAuth())).toThrow(
      'useAuth must be used within an AuthProvider'
    );

    consoleErrorSpy.mockRestore();
  });
});
