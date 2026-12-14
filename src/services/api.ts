import type { ApiResponse, Category, Product } from '../types/product';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.kruoh.dev';
const API_TOKEN = import.meta.env.VITE_API_TOKEN || '';

interface ApiErrorBody {
  message?: string;
}

export interface ProductQueryParams {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
}

async function fetchWithAuth<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = new Headers(options.headers || {});

  headers.set('Accept', 'application/json');
  const activeToken = localStorage.getItem('user_token') || API_TOKEN;
  if (activeToken) {
    headers.set('Authorization', `Bearer ${activeToken}`);
  }

  const res = await fetch(url, { ...options, headers });
  if (!res.ok) {
    const errorBody = (await res.json().catch(() => null)) as ApiErrorBody | null;
    throw new Error(errorBody?.message || `HTTP ${res.status}: ${res.statusText}`);
  }

  const json = (await res.json()) as ApiResponse<T>;
  return json.data;
}

export const productService = {
  async getProducts(params?: ProductQueryParams): Promise<Product[]> {
    const query = new URLSearchParams();
    if (params?.category) query.append('category', params.category);
    if (params?.search) query.append('search', params.search);
    if (params?.page !== undefined) query.append('page', String(params.page));
    query.append('limit', String(params?.limit ?? 50));

    const qs = query.toString() ? `?${query.toString()}` : '';
    return fetchWithAuth<Product[]>(`/api/products${qs}`);
  },

  async getProductById(id: string): Promise<Product> {
    return fetchWithAuth<Product>(`/api/products/${encodeURIComponent(id)}`);
  },

  async getCategories(): Promise<Category[]> {
    return fetchWithAuth<Category[]>('/api/categories');
  }
};
