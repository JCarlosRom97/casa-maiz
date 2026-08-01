import { QueryClient, focusManager } from '@tanstack/react-query';
import { AppState, AppStateStatus, Platform } from 'react-native';

/**
 * Creates and configures the global QueryClient instance.
 * Synchronizes React Native's AppState with TanStack Query's FocusManager 
 * to handle background/foreground cache revalidation.
 */
export function createConfiguredQueryClient(): QueryClient {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5, // 5m freshness window to reduce unnecessary CMS re-fetches
        gcTime: 1000 * 60 * 60 * 24, // 24h cache retention for offline-first resilience
        retry: (failureCount: number, error: any) => {
          // Bypasses retries on client errors (4xx) to prevent useless network overhead
          if ((error as any)?.status >= 400 && (error as any)?.status < 500) return false;
          return failureCount < 2;
        },
        refetchOnWindowFocus: false, // Delegated to React Navigation focus triggers per screen
        throwOnError: true,
      },
    },
  });

  // Sync native app visibility with React Query's focus manager
  AppState.addEventListener('change', (status: AppStateStatus) => {
    if (Platform.OS !== 'web') {
      focusManager.setFocused(status === 'active');
    }
  });

  return queryClient;
}