import { QueryClient } from '@tanstack/react-query';
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';
import { storageService } from './storage';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: 1000 * 60 * 60 * 24,
      staleTime: 1000 * 60 * 5,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

export const persister = createSyncStoragePersister({
  storage: {
    getItem: (key: string) => {
      return storageService.getItem(key) ?? null;
    },
    setItem: (key: string, value: string) => {
      storageService.setItem(key, value);
    },
    removeItem: (key: string) => {
      storageService.removeItem(key);
    },
  },
  key: 'REACT_QUERY_CACHE',
  throttleTime: 1000,
});
