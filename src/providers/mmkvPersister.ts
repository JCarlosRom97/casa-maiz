import { createMMKV } from 'react-native-mmkv';
import { Persister } from '@tanstack/react-query-persist-client';

export const storage = createMMKV()

export const mmkvPersister: Persister = {
  persistClient: async (client) => {
    storage.set('REACT_QUERY_OFFLINE_CACHE', JSON.stringify(client));
  },
  restoreClient: async () => {
    const cache = storage.getString('REACT_QUERY_OFFLINE_CACHE');
    return cache ? JSON.parse(cache) : undefined;
  },
  removeClient: async () => {
    storage.remove('REACT_QUERY_OFFLINE_CACHE');
  },
};