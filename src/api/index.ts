
export const TOKEN_STORAGE_KEY = 'bancoxyz_token';
export const USER_STORAGE_KEY = 'bancoxyz_user';

let headers: Record<string, string> = {
  'Content-Type': 'application/json',
};

export function setAuthToken(token: string) {
  headers['Authorization'] = `Bearer ${token}`;
}

export function clearAuthToken() {
  delete headers['Authorization'];
}

export function getHeaders() {
  return headers;
}
