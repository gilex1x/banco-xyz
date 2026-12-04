import { authService } from './autService';
import type { LoginRequest, LoginResponse } from '../../api/types';

jest.mock('@/api/env', () => ({
  env: {
    apiLoginUrl: 'https://api.example.com/login',
  },
}));

describe('Test auth services', () => {
  const credentials: LoginRequest = {
    email: 'gabriel@topaz.com',
    password: '1111',
  };

  const mockResponse: LoginResponse = {
    token: 'fake-jwt-token',
    user: {
      id: 1,
      name: 'Gabriel Topaz',
      email: 'gabriel@topaz.com',
    },
  };

  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('sends POST request and returns login response on success', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValueOnce(mockResponse),
    });

    const result = await authService.login(credentials);

    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(global.fetch).toHaveBeenCalledWith('https://api.example.com/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    expect(result).toEqual(mockResponse);
  });

  it('throws an error when response is not ok (e.g. 401)', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 401,
    });

    await expect(authService.login(credentials)).rejects.toThrow('Failed to login');
  });

  it('propagates network errors when fetch rejects', async () => {
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

    await expect(authService.login(credentials)).rejects.toThrow('Network error');
  });
});
