import {env} from '@/env';
import type { LoginRequest, LoginResponse } from './types';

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

        return response.json();
    }
}