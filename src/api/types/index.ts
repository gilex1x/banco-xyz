
export enum TransactionStatus {
  SUCCESS = "success",
  ERROR = "error",
}

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Payeer {
  document: string;
  name: string;
}

export interface Transaction {
  value: number;
  date: string;
  currency: string;
  payeer: Payeer;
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
  currency: string;
  accountBalance: number;
}

export interface TransactionRequest {
  value: number;
  currency: string;
  payeerDocument: string;
  transferDate: string;
}

export interface TransactionListResponse {
  message: string;
  transfers: Transaction[];
}

export interface CreateTransactionResponse {
  status: TransactionStatus;
}