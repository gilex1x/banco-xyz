import { transferService } from './transferService';
import { TransactionStatus, type TransactionRequest } from '@/api/types';

jest.mock('@/api/env', () => ({
  env: {
    apiTransferUrl: 'https://api.example.com/transfer',
    apiTransferListUrl: 'https://api.example.com/transferList',
  },
}));

describe('transferService', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('unwraps transfers array from API response object in listTransfers', async () => {
    const apiPayload = {
      message: 'OK',
      transfers: [
        {
          value: 1000,
          date: '2024-08-25',
          currency: 'USD',
          payeer: { document: '12019910177', name: 'Ronaldo de Assis Moreira' },
        },
      ],
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValueOnce(apiPayload),
    });

    const result = await transferService.listTransfers();

    expect(result).toEqual(apiPayload.transfers);
  });

  it('creates a transfer and returns status response', async () => {
    const requestPayload: TransactionRequest = {
      value: 200,
      currency: 'USD',
      payeerDocument: '123456',
      transferDate: '2026-12-05',
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValueOnce({ status: TransactionStatus.SUCCESS }),
    });

    const result = await transferService.createTransfer(requestPayload);

    expect(result).toEqual({ status: TransactionStatus.SUCCESS });
  });
});
