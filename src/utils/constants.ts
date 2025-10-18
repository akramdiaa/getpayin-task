export const API_BASE_URL = 'https://dummyjson.com';

export const API_ENDPOINTS = {
  LOGIN: '/auth/login',
  ME: '/auth/me',
  PRODUCTS: '/products',
  CATEGORIES: '/products/categories',
  CATEGORY_PRODUCTS: (category: string) => `/products/category/${category}`,
  DELETE_PRODUCT: (id: number) => `/products/${id}`,
} as const;

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
  QUERY_CACHE: 'react_query_cache',
} as const;

export const SUPERADMIN_USERS = ['emilys'];

export const AUTO_LOCK_TIMEOUT = 10000;

export const SELECTED_CATEGORY = 'smartphones';
