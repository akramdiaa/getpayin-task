import { API_ENDPOINTS } from '@utils/constants';
import { ProductsResponse, DeleteProductResponse } from '../types';
import apiClient from './api';

export const productsService = {
  getAllProducts: async (limit = 30, skip = 0): Promise<ProductsResponse> => {
    const { data } = await apiClient.get<ProductsResponse>(
      `${API_ENDPOINTS.PRODUCTS}?limit=${limit}&skip=${skip}`,
    );
    return data;
  },

  getCategories: async (): Promise<string[]> => {
    const { data } = await apiClient.get<string[]>(API_ENDPOINTS.CATEGORIES);
    return data;
  },

  getCategoryProducts: async (
    category: string,
    limit = 30,
    skip = 0,
  ): Promise<ProductsResponse> => {
    const { data } = await apiClient.get<ProductsResponse>(
      `${API_ENDPOINTS.CATEGORY_PRODUCTS(
        category,
      )}?limit=${limit}&skip=${skip}`,
    );
    return data;
  },

  deleteProduct: async (id: number): Promise<DeleteProductResponse> => {
    const { data } = await apiClient.delete<DeleteProductResponse>(
      API_ENDPOINTS.DELETE_PRODUCT(id),
    );
    return data;
  },
};
