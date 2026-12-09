import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { VILLA_AMENITIES } from '@/data/villas';
import { useVillas } from '@/features/properties/useVillas';
import type { PropertyType, UKRegion, VillaFilterParams } from '@/types/property';
import { PageHead } from '@/components/common/PageHead';
import { VillaCard } from '@/components/property/VillaCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';

const REGIONS: Array<UKRegion | 'All'> = [
  'All',
  'Cotswolds',
  'Cornwall',
  'Scottish Highlands',
  'Lake District',
  'Surrey Hills',
  'London',
];

const PROPERTY_TYPES: Array<PropertyType | 'All'> = [
  'All',
  'Country Estate',
  'Coastal Sanctuary',
  'Highland Lodge',
  'Architectural Manor',
  'Townhouse Residence',
];

export function VillasPage() {
  const [searchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [search, setSearch] = useState('');
  const [region, setRegion] = useState<UKRegion | 'All'>(
    (searchParams.get('region') as UKRegion | null) ?? 'All'
  );
  const [propertyType, setPropertyType] = useState<PropertyType | 'All'>('All');
  const [minGuests, setMinGuests] = useState<number>(
    Number(searchParams.get('guests')) || 0
  );
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<VillaFilterParams['sortBy']>('featured');

  const filters: VillaFilterParams = useMemo(
    () => ({
      search,
      region,
      propertyType,
      minGuests: minGuests || undefined,
      amenities: selectedAmenities,
      sortBy,
    }),
    [search, region, propertyType, minGuests, selectedAmenities, sortBy]
  );

  const { villas, isLoading } = useVillas(filters);

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const resetFilters = () => {
    setSearch('');
    setRegion('All');
    setPropertyType('All');
    setMinGuests(0);
    setSelectedAmenities([]);
    setSortBy('featured');
  };

  const filterPanelContent = (
    <div className="space-y-6">
      <div>
        <label
          htmlFor="filter-search"
          className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] uppercase text-[#343832]"
        >
          Keyword or Location
        </label>
        <input
          id="filter-search"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="e.g. Burford, Cornwall..."
          className="w-full border border-[#E7E3DA] bg-[#FFFFFF] px-3 py-2 text-sm text-[#171916]"
        />
      </div>

      <div>
        <label
          htmlFor="filter-region"
          className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] uppercase text-[#343832]"
        >
          UK Region
        </label>
        <select
          id="filter-region"
          value={region}
          onChange={(e) => setRegion(e.target.value as UKRegion | 'All')}
          className="w-full border border-[#E7E3DA] bg-[#FFFFFF] px-3 py-2 text-sm text-[#171916]"
        >
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r === 'All' ? 'All Regions' : r}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="filter-type"
          className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] uppercase text-[#343832]"
        >
          Residence Type
        </label>
        <select
          id="filter-type"
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value as PropertyType | 'All')}
          className="w-full border border-[#E7E3DA] bg-[#FFFFFF] px-3 py-2 text-sm text-[#171916]"
        >
          {PROPERTY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t === 'All' ? 'All Residence Types' : t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="filter-guests"
          className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] uppercase text-[#343832]"
        >
          Minimum Guests
        </label>
        <select
          id="filter-guests"
          value={minGuests}
          onChange={(e) => setMinGuests(Number(e.target.value))}
          className="w-full border border-[#E7E3DA] bg-[#FFFFFF] px-3 py-2 text-sm text-[#171916]"
        >
          <option value={0}>Any capacity</option>
          {[4, 6, 8, 10, 12, 14].map((count) => (
            <option key={count} value={count}>
              {count}+ Guests
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className="mb-2 text-[11px] font-medium tracking-[0.12em] uppercase text-[#343832]">
          Amenities
        </p>
        <div className="space-y-2">
          {VILLA_AMENITIES.map((amenity) => (
            <label
              key={amenity}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-[#343832]"
            >
              <input
                type="checkbox"
                checked={selectedAmenities.includes(amenity)}
                onChange={() => toggleAmenity(amenity)}
                className="h-4 w-4 accent-[#171916]"
              />
              <span>{amenity}</span>
            </label>
          ))}
        </div>
      </div>

      <Button variant="outline" size="sm" className="w-full" onClick={resetFilters}>
        Reset Filters
      </Button>
    </div>
  );

  return (
    <>
      <PageHead
        title="The Villa Collection — AUREVA"
        description="Browse AUREVA’s curated collection of luxury private villas and country estates across the United Kingdom."
        canonicalPath={ROUTES.villas}
      />

      <section className="border-b border-[#E7E3DA] bg-[#FFFFFF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#858B78]">
            Private Portfolio
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-normal text-[#171916] sm:text-6xl">
            The AUREVA Collection
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#343832]">
            Eighteen architectural estates, coastal sanctuaries, and highland lodges across the
            United Kingdom—each inspected and stewarded by our Mayfair team.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E7E3DA] pb-4">
          <p className="text-sm text-[#343832]">
            Showing <strong className="font-medium text-[#171916]">{villas.length}</strong>{' '}
            {villas.length === 1 ? 'residence' : 'residences'}
          </p>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>Filters</span>
            </Button>

            <label htmlFor="sort-villas" className="sr-only">
              Sort residences
            </label>
            <select
              id="sort-villas"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as VillaFilterParams['sortBy'])}
              className="border border-[#E7E3DA] bg-[#FFFFFF] px-3 py-2 text-xs font-medium tracking-[0.08em] uppercase text-[#171916]"
            >
              <option value="featured">Curated Order</option>
              <option value="price-asc">Rate: Low to High</option>
              <option value="price-desc">Rate: High to Low</option>
              <option value="guests-desc">Largest Capacity</option>
            </select>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="border border-[#E7E3DA] bg-[#FFFFFF] p-6">{filterPanelContent}</div>
          </aside>

          <div className="lg:col-span-9">
            {isLoading ? (
              <div className="grid gap-8 md:grid-cols-2">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="h-96 animate-pulse bg-[#E7E3DA]/60" />
                ))}
              </div>
            ) : villas.length === 0 ? (
              <EmptyState
                title="No residences match your criteria"
                description="Adjust your region, guest capacity, or amenity filters to explore the full AUREVA collection."
                action={
                  <Button variant="primary" onClick={resetFilters}>
                    Reset All Filters
                  </Button>
                }
              />
            ) : (
              <div className="grid gap-8 md:grid-cols-2">
                {villas.map((villa) => (
                  <VillaCard key={villa.id} villa={villa} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter villas"
          className="fixed inset-0 z-50 flex justify-end bg-[#171916]/60 lg:hidden"
        >
          <div className="h-full w-full max-w-sm overflow-y-auto bg-[#F7F5EF] p-6">
            <div className="mb-6 flex items-center justify-between border-b border-[#E7E3DA] pb-4">
              <h2 className="font-editorial text-2xl text-[#171916]">Filter Collection</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-1 text-[#171916]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterPanelContent}
            <Button
              variant="primary"
              className="mt-6 w-full"
              onClick={() => setMobileFiltersOpen(false)}
            >
              Show {villas.length} Residences
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
