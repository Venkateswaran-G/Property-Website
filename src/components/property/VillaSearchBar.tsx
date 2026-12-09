import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Search, Users } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/ui/Button';

const REGIONS = [
  'All',
  'Cotswolds',
  'Cornwall',
  'Scottish Highlands',
  'Lake District',
  'Surrey Hills',
  'London',
];

export function VillaSearchBar() {
  const navigate = useNavigate();
  const [region, setRegion] = useState('All');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('4');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (region !== 'All') params.set('region', region);
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests) params.set('guests', guests);

    const query = params.toString();
    navigate(query ? `${ROUTES.villas}?${query}` : ROUTES.villas);
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Search private villas"
      className="grid grid-cols-1 gap-4 border border-[#E7E3DA] bg-[#FFFFFF] p-4 shadow-sm md:grid-cols-2 lg:grid-cols-12 lg:items-end lg:p-5"
    >
      <div className="lg:col-span-3">
        <label
          htmlFor="search-region"
          className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[#858B78]"
        >
          <MapPin className="h-3.5 w-3.5 text-[#C6A46A]" aria-hidden="true" />
          Destination
        </label>
        <select
          id="search-region"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="w-full border border-[#E7E3DA] bg-[#F7F5EF]/50 px-3 py-2.5 text-sm text-[#171916] focus:border-[#171916]"
        >
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r === 'All' ? 'All UK Regions' : r}
            </option>
          ))}
        </select>
      </div>

      <div className="lg:col-span-3">
        <label
          htmlFor="search-checkin"
          className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[#858B78]"
        >
          <Calendar className="h-3.5 w-3.5 text-[#C6A46A]" aria-hidden="true" />
          Arrival
        </label>
        <input
          id="search-checkin"
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="w-full border border-[#E7E3DA] bg-[#F7F5EF]/50 px-3 py-2.5 text-sm text-[#171916] focus:border-[#171916]"
        />
      </div>

      <div className="lg:col-span-2">
        <label
          htmlFor="search-checkout"
          className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[#858B78]"
        >
          <Calendar className="h-3.5 w-3.5 text-[#C6A46A]" aria-hidden="true" />
          Departure
        </label>
        <input
          id="search-checkout"
          type="date"
          value={checkOut}
          min={checkIn || undefined}
          onChange={(e) => setCheckOut(e.target.value)}
          className="w-full border border-[#E7E3DA] bg-[#F7F5EF]/50 px-3 py-2.5 text-sm text-[#171916] focus:border-[#171916]"
        />
      </div>

      <div className="lg:col-span-2">
        <label
          htmlFor="search-guests"
          className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[#858B78]"
        >
          <Users className="h-3.5 w-3.5 text-[#C6A46A]" aria-hidden="true" />
          Guests
        </label>
        <select
          id="search-guests"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="w-full border border-[#E7E3DA] bg-[#F7F5EF]/50 px-3 py-2.5 text-sm text-[#171916] focus:border-[#171916]"
        >
          {[2, 4, 6, 8, 10, 12, 14].map((count) => (
            <option key={count} value={String(count)}>
              {count}+ Guests
            </option>
          ))}
        </select>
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
