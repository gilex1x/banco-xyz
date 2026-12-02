
enum TransactionStatus {
  SUSCESS = "success",
  ERROR = "error",
}
export interface User {
  id?: number;
  name?: string;
  email?: string;
  document?: string;
}
export interface Transaction {
  value: number;
  currency: string;
  payeer: User;
  transferDate: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface BalanceResponse {
  balance: number;
  currency: string;
}

export interface TransactionRequest {
  value: number;
  currency: string;
  payeerDocument: string;
  transferDate: string;
}

export interface TransactionListReponse {
  transactions: Transaction[];
}

export interface CreateTransactionResponse {
  status: TransactionStatus;
}