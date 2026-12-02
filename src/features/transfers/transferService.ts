import { env } from '@/api/env';
import { getHeaders } from '@/api';
import type { TransactionListResponse, CreateTransactionResponse, TransactionRequest } from '@/api/types';

export const transferService = {

    createTransfer: async (transaction: TransactionRequest): Promise<CreateTransactionResponse> => {
        const response = await fetch(env.apiTransferUrl, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(transaction),
        });

        if (!response.ok ) {
            throw new Error('Failed to create transfer');
        }

        return response.json();

    },
    listTransfers: async (): Promise<TransactionListResponse> => {
        const response = await fetch(env.apiTransferListUrl, {
            method: 'GET',
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to list transfers');
        }

        return response.json();
    }
}