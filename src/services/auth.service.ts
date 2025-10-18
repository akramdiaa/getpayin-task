import { API_ENDPOINTS, STORAGE_KEYS } from '@utils/constants';
import { AuthResponse, LoginCredentials, User } from '../types';
import apiClient from './api';
import { storageService } from './storage';

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.LOGIN,
      credentials,
    );

    storageService.setItem(STORAGE_KEYS.AUTH_TOKEN, data.accessToken);
    storageService.setObject(STORAGE_KEYS.USER, data);

    return data;
  },

  getMe: async (): Promise<User> => {
    const { data } = await apiClient.get<User>(API_ENDPOINTS.ME);
    return data;
  },

  logout: (): void => {
    storageService.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    storageService.removeItem(STORAGE_KEYS.USER);
  },

  getStoredToken: (): string | undefined => {
    return storageService.getItem(STORAGE_KEYS.AUTH_TOKEN);
  },

  getStoredUser: (): User | null => {
    return storageService.getObject<User>(STORAGE_KEYS.USER);
  },
};
