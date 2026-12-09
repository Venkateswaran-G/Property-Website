import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Search, Users } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/ui/Button';
import { DateInput } from '@/components/ui/DateInput';

const REGIONS = [
  'All',
  'Cotswolds',
  'Cornwall',
  'Scottish Highlands',
  'Lake District',
  'Surrey Hills',
  'Northumberland',
  'London',
];

export function VillaSearchBar() {
  const navigate = useNavigate();
  const [region, setRegion] = useState('All');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState('');
  const [children, setChildren] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (region !== 'All') params.set('region', region);
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (adults) params.set('adults', adults);
    if (children) params.set('children', children);
    const total = (Number(adults) || 0) + (Number(children) || 0);
    if (total > 0) params.set('guests', String(total));

    const query = params.toString();
    navigate(query ? `${ROUTES.villas}?${query}` : ROUTES.villas);
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Search private villas"
      className="grid grid-cols-1 gap-4 border border-[#EAE0D0] bg-[#FFFFFF] p-4 shadow-sm md:grid-cols-2 lg:grid-cols-12 lg:items-end lg:p-5"
    >
      <div className="lg:col-span-3">
        <label
          htmlFor="search-region"
          className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[#5B4632]"
        >
          <MapPin className="h-3.5 w-3.5 text-[#C8792C]" aria-hidden="true" />
          Destination
        </label>
        <select
          id="search-region"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="w-full border border-[#EAE0D0] bg-[#FAF6EE]/50 px-3 py-2.5 text-sm text-[#241B13] focus:border-[#5B4632]"
        >
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r === 'All' ? 'All UK Regions' : r}
            </option>
          ))}
        </select>
      </div>

      <div className="lg:col-span-2">
        <label
          htmlFor="search-checkin"
          className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[#5B4632]"
        >
          <Calendar className="h-3.5 w-3.5 text-[#C8792C]" aria-hidden="true" />
          Check In
        </label>
        <DateInput id="search-checkin" value={checkIn} onChange={setCheckIn} />
      </div>

      <div className="lg:col-span-2">
        <label
          htmlFor="search-checkout"
          className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[#5B4632]"
        >
          <Calendar className="h-3.5 w-3.5 text-[#C8792C]" aria-hidden="true" />
          Check Out
        </label>
        <DateInput
          id="search-checkout"
          value={checkOut}
          min={checkIn || undefined}
          onChange={setCheckOut}
        />
      </div>

      <div className="lg:col-span-3">
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label
              htmlFor="search-adults"
              className="mb-1.5 flex items-center gap-1 text-[11px] font-medium tracking-[0.12em] uppercase text-[#5B4632]"
            >
              <Users className="h-3.5 w-3.5 text-[#C8792C]" aria-hidden="true" />
              Adults
            </label>
            <select
              id="search-adults"
              value={adults}
              onChange={(e) => setAdults(e.target.value)}
              className="w-full border border-[#EAE0D0] bg-[#FAF6EE]/50 px-2.5 py-2.5 text-sm text-[#241B13] focus:border-[#5B4632]"
            >
              <option value="">Select Adults</option>
              {[1, 2, 4, 6, 8, 10, 12, 14].map((count) => (
                <option key={count} value={String(count)}>
                  {count} {count === 1 ? 'Adult' : 'Adults'}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="search-children"
              className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] uppercase text-[#5B4632]"
            >
              Children
            </label>
            <select
              id="search-children"
              value={children}
              onChange={(e) => setChildren(e.target.value)}
              className="w-full border border-[#EAE0D0] bg-[#FAF6EE]/50 px-2.5 py-2.5 text-sm text-[#241B13] focus:border-[#5B4632]"
            >
              {[0, 1, 2, 3, 4, 5, 6].map((count) => (
                <option key={count} value={String(count)}>
                  {count} {count === 1 ? 'Child' : 'Children'}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2">
        <Button type="submit" variant="primary" className="w-full py-3">
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>Search</span>
        </Button>
      </div>
    </form>
  );
}
