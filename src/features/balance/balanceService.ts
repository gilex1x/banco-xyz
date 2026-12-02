import {env} from '@/env';
import type { LoginResponse } from '../auth/types';
import { getHeaders } from '@/api';

export const balanceService ={
    getBalance: async (): Promise<LoginResponse> => {
        const response = await fetch(env.apiBalanceUrl, {
            method: 'GET',
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to get balance');
        }

        return response.json();
    }
}