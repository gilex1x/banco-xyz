import {env} from '@/api/env';
import { setAuthToken, clearAuthToken } from '@/api';
import type { LoginRequest, LoginResponse } from '@/api/types';

export const authService = {
    login: async (data: LoginRequest): Promise<LoginResponse> => {
        const response = await fetch(env.apiLoginUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error('Failed to login');
        }

        const loginResponse = await response.json();
        setAuthToken(loginResponse.token);
        return loginResponse;
    },
    logout: () => {
        clearAuthToken();
    }
}