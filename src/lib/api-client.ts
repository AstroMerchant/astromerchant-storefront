const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An unexpected error occurred' }));
    throw new Error(error.message || 'API request failed');
  }

  return response.json();
}

export const apiClient = {
  products: {
    getAll: (merchantId?: string) => {
      const query = merchantId ? `?merchantId=${merchantId}` : '';
      return apiFetch<any[]>(`/products${query}`);
    },
    getById: (id: string) => apiFetch<any>(`/products/${id}`),
  },
  invoices: {
    create: (data: any, token: string) => 
      apiFetch<any>(`/invoices/create`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      }),
  },
};
