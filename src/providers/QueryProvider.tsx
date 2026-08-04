import React, { ReactNode, useMemo } from 'react';
import { Alert } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import {
  onlineManager,
  QueryClient,
} from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';

import { createConfiguredQueryClient } from '../config/reactQuery';
import { mmkvPersister } from './mmkvPersister';

interface QueryProviderProps {
  children: ReactNode;
}

const ONE_DAY = 1000 * 60 * 60 * 24;

/**
 * Synchronize TanStack Query online state with React Native NetInfo.
 */
onlineManager.setEventListener((setOnline) => {
  let wasOnline = true;

  return NetInfo.addEventListener((state) => {
    const online =
      state.isConnected === true &&
      state.isInternetReachable !== false;

    setOnline(online);

    if (wasOnline && !online) {
      Alert.alert(
        'Sin conexión a internet',
        'Estás sin conexión. Se mostrarán los últimos datos almacenados en tu dispositivo.',
        [{ text: 'Entendido' }],
      );
    }

    wasOnline = online;
  });
});

export const QueryProvider: React.FC<QueryProviderProps> = ({
  children,
}) => {
  const queryClient: QueryClient = useMemo(
    () => createConfiguredQueryClient(),
    [],
  );

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister: mmkvPersister,
        maxAge: ONE_DAY,
      }}
      onSuccess={() => {
        queryClient.resumePausedMutations();
      }}
    >
      {children}
    </PersistQueryClientProvider>
  );
};