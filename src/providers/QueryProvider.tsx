import React, { ReactNode, useState } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { createConfiguredQueryClient } from '../config/reactQuery';

interface QueryProviderProps {
  children: ReactNode;
}

/**
 * Root wrapper providing the configured TanStack Query client instance to the component tree.
 */
export const QueryProvider: React.FC<QueryProviderProps> = ({ children }) => {
  // Lazy initializer guarantees a single stable instance across re-renders without re-instantiating on hot reloads
  const [queryClient] = useState(() => createConfiguredQueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};