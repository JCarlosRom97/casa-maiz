import React, { ReactNode, useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { onlineManager } from '@tanstack/react-query';
import NetInfo from '@react-native-community/netinfo';
import { createConfiguredQueryClient } from '../config/reactQuery';
import { mmkvPersister } from './mmkvPersister';

interface QueryProviderProps {
  children: ReactNode;
}

// 1. Synchronize network connectivity status with TanStack Query to pause/resume queries automatically
onlineManager.setEventListener((setOnline) => {
  return NetInfo.addEventListener((state) => {
    setOnline(!!state.isConnected);
  });
});

/**
 * Root wrapper providing the configured TanStack Query client instance with MMKV persistence and offline alerts.
 */
export const QueryProvider: React.FC<QueryProviderProps> = ({ children }) => {
  // Lazy initializer guarantees a single stable QueryClient instance across re-renders
  const [queryClient] = useState(() => createConfiguredQueryClient());

  useEffect(() => {
    // Keep track of the previous connection state to prevent false triggers on reconnection
    let previousConnectionState: boolean | null = null;

    // 2. Listen to network state changes in real-time to notify the user when offline
    const unsubscribe = NetInfo.addEventListener((state) => {
      const isConnected = state.isConnected;

      // Only trigger the alert if we transitioned explicitly from true (or initial) to false
      if (previousConnectionState === true && isConnected === false) {
        Alert.alert(
          'Sin conexión a internet',
          'Estás actualmente sin conexión. Mostrando los últimos datos guardados en tu dispositivo.',
          [{ text: 'Entendido' }]
        );
      }

      // Update the previous state reference
      previousConnectionState = isConnected;
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister: mmkvPersister,
        maxAge: 1000 * 60 * 60 * 24, // 24 hours (must match your gcTime configuration)
      }}
    >
      {children}
    </PersistQueryClientProvider>
  );
};