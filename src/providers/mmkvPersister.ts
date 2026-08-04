import { createMMKV } from 'react-native-mmkv';
import { Persister, PersistedClient } from '@tanstack/react-query-persist-client';

const QUERY_CACHE_KEY = 'REACT_QUERY_OFFLINE_CACHE';

export const storage = createMMKV();

export const mmkvPersister: Persister = {
  persistClient: async (client: PersistedClient) => {
    try {
      storage.set(QUERY_CACHE_KEY, JSON.stringify(client));
    } catch (error) {
      console.error('[React Query] Failed to persist cache:', error);
    }
  },

  restoreClient: async () => {
    try {
      const cache = storage.getString(QUERY_CACHE_KEY);

      if (!cache) {
        return undefined;
      }

      return JSON.parse(cache) as PersistedClient;
    } catch (error) {
      console.error('[React Query] Failed to restore cache:', error);

      // Remove corrupted cache
      storage.remove(QUERY_CACHE_KEY);

      return undefined;
    }
  },

  removeClient: async () => {
    storage.remove(QUERY_CACHE_KEY);
  },
};