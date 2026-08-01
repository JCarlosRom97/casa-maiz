import { useCallback, useMemo } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient, validateContractEnvelope } from '../api/client';
import { ApiResponse } from '../types/cms';

/**
 * Resolves the appropriate Content API endpoint based on the requested screen slug.
 */
const fetchScreenLayout = async (screenSlug: string): Promise<ApiResponse> => {
  // Routes legal pages to their dedicated static endpoint structure
  const endpoint = screenSlug.includes('legal')
    ? '/api/content/v1/legal/privacy_policy'
    : `/api/content/v1/pages/${screenSlug}`;

  const response = await apiClient.get<ApiResponse>(endpoint);
  validateContractEnvelope(response.data);

  return response.data;
};

/**
 * Custom hook for fetching and caching CMS layout definitions.
 * Provides prefetching capabilities to enable zero-latency screen transitions.
 */
export const useCMSLayout = (screenSlug: string) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['cms', 'screens', screenSlug],
    queryFn: () => fetchScreenLayout(screenSlug),
    // Unwraps the root payload so consumers directly receive block layout structure
    select: (data: ApiResponse) => {
      if (!data?.data) return undefined;
      return data.data;
    },
  });

  /**
   * Warms up the cache for anticipated navigation destinations (e.g., on button focus or hover).
   */
  const prefetchScreen = useCallback(
    (nextScreenSlug: string) => {
      queryClient.prefetchQuery({
        queryKey: ['cms', 'screens', nextScreenSlug],
        queryFn: () => fetchScreenLayout(nextScreenSlug),
        staleTime: 1000 * 60 * 5,
      });
    },
    [queryClient]
  );

  return useMemo(
    () => ({
      ...query,
      data: query.data,
      prefetchScreen,
    }),
    [query, prefetchScreen]
  );
};