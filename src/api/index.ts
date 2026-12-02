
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
