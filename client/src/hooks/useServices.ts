import { useQuery } from '@tanstack/react-query';
import { ApiError, api, hasConfiguredApi } from '../lib/api';
import { CATALOG_BY_SLUG, loadServiceBySlug } from '../data/catalog';
import type { ServiceBlueprint } from '../types/service';

function shouldUseLocalCatalogOnly(): boolean {
  return !hasConfiguredApi || (typeof navigator !== 'undefined' && navigator.onLine === false);
}

export function useServiceDetail(slug: string | undefined) {
  const isKnownCatalogSlug = Boolean(slug && CATALOG_BY_SLUG.has(slug));

  const query = useQuery<{ service: ServiceBlueprint | null }>({
    queryKey: ['service', slug],
    enabled: Boolean(slug),
    networkMode: 'always',
    staleTime: 1000 * 60 * 5,
    retry: 0,
    queryFn: async () => {
      if (!slug) return { service: null };
      if (shouldUseLocalCatalogOnly()) {
        const local = await loadServiceBySlug(slug);
        return { service: local };
      }
      try {
        const remote = await api.getService(slug);
        return { service: remote };
      } catch (err) {
        if (err instanceof ApiError && err.status === 404 && !isKnownCatalogSlug) {
          return { service: null };
        }
        const local = await loadServiceBySlug(slug);
        return { service: local };
      }
    },
  });

  // Keep loading state true until query settles for the current slug (prevents "Not found" flash)
  const isResolving = Boolean(slug) && (query.isPending || query.isLoading);
  const isOfflineLoadError = isKnownCatalogSlug && query.isError;

  return {
    ...query,
    service: query.data?.service ?? null,
    isLoading: isResolving,
    isOfflineLoadError,
    retry: () => {
      void query.refetch();
    },
  };
}
