import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { VILLAS_DATA } from '@/data/villas';
import type { Villa, VillaFilterParams } from '@/types/property';

/**
 * Fetches villa collection with realistic demonstration data fallback.
 * When the backend endpoint is live, swap the queryFn to `propertiesApi.getAll(filters)`.
 */
export function useVillas(filters?: VillaFilterParams) {
  const query = useQuery<Villa[]>({
    queryKey: ['villas'],
    queryFn: async () => VILLAS_DATA,
    // Render with data on the very first paint (no pop-in layout shift).
    initialData: VILLAS_DATA,
    staleTime: 5 * 60 * 1000,
  });

  const filtered = useMemo(() => {
    const items = query.data ?? [];
    return items
      .filter((villa) => {
        if (filters?.search) {
          const term = filters.search.toLowerCase();
          const matches =
            villa.name.toLowerCase().includes(term) ||
            villa.location.toLowerCase().includes(term) ||
            villa.region.toLowerCase().includes(term);
          if (!matches) return false;
        }
        if (filters?.region && filters.region !== 'All' && villa.region !== filters.region) {
          return false;
        }
        if (
          filters?.propertyType &&
          filters.propertyType !== 'All' &&
          villa.propertyType !== filters.propertyType
        ) {
          return false;
        }
        if (filters?.minGuests && villa.maxGuests < filters.minGuests) {
          return false;
        }
        if (filters?.amenities && filters.amenities.length > 0) {
          const hasAll = filters.amenities.every((a) => villa.amenities.includes(a));
          if (!hasAll) return false;
        }
        return true;
      })
      .sort((a, b) => {
        switch (filters?.sortBy) {
          case 'price-asc':
            return a.nightlyRateGbp - b.nightlyRateGbp;
          case 'price-desc':
            return b.nightlyRateGbp - a.nightlyRateGbp;
          case 'guests-desc':
            return b.maxGuests - a.maxGuests;
          default:
            return Number(b.featured) - Number(a.featured);
        }
      });
  }, [query.data, filters]);

  return {
    ...query,
    villas: filtered,
  };
}

export function useVillaBySlug(slug: string | undefined) {
  return useQuery<Villa | undefined>({
    queryKey: ['villa', slug],
    queryFn: async () => VILLAS_DATA.find((v) => v.slug === slug),
    initialData: () => VILLAS_DATA.find((v) => v.slug === slug),
    enabled: Boolean(slug),
  });
}
