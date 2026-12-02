import {env} from '@/api/env';
import { getHeaders } from '@/api';
import type { BalanceResponse } from '@/api/types';

export const balanceService ={
    getBalance: async (): Promise<BalanceResponse> => {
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