import { env } from '@/api/env';
import { getHeaders } from '@/api';
import type {
    Transaction,
    TransactionListResponse,
    CreateTransactionResponse,
    TransactionRequest,
} from '@/api/types';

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
    listTransfers: async (): Promise<Transaction[]> => {
        const response = await fetch(env.apiTransferListUrl, {
            method: 'GET',
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to list transfers');
        }

        const data: TransactionListResponse | Transaction[] = await response.json();
        return Array.isArray(data) ? data : (data.transfers ?? []);
    }
}