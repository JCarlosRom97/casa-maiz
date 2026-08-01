import { useCallback, useMemo } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient, validateContractEnvelope } from '../api/client';
import { ApiResponse } from '../types/cms';

/**
 * Resolves the appropriate Content API endpoint based on the requested screen slug.
 * 
 * @param screenSlug - The unique identifier for the requested screen.
 * @param signal - The AbortSignal provided by TanStack Query for request cancellation.
 */
const fetchScreenLayout = async (screenSlug: string, signal?: AbortSignal): Promise<ApiResponse> => {
  // Routes legal pages to their dedicated static endpoint structure
  const endpoint = screenSlug.includes('legal')
    ? '/api/content/v1/legal/privacy_policy'
    : `/api/content/v1/pages/${screenSlug}`;

  // Passes the signal to the HTTP client (e.g., Axios/Fetch) to enable network-level cancellation
  const response = await apiClient.get<ApiResponse>(endpoint, { signal });
  validateContractEnvelope(response.data);

  return response.data;
};

/**
 * Custom hook for fetching and caching CMS layout definitions.
 * Provides prefetching capabilities to enable zero-latency screen transitions.
 * Fully supports request cancellation and safely ignores obsolete network responses.
 */
export const useCMSLayout = (screenSlug: string) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['cms', 'screens', screenSlug],
    // Extracts the signal from the query context and passes it down to the fetcher function
    queryFn: ({ signal }) => fetchScreenLayout(screenSlug, signal),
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
        // Extracts the signal during prefetch as well, ensuring unused prefetches can be aborted
        queryFn: ({ signal }) => fetchScreenLayout(nextScreenSlug, signal),
        staleTime: 1000 * 60 * 5, // Matches global configuration for freshness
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