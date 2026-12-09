import { useMemo, useState } from 'react';
import { differenceInCalendarDays } from 'date-fns';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import type { Villa } from '@/types/property';
import { formatCurrencyGbp } from '@/utils/format';
import { Button } from '@/components/ui/Button';

export interface StickyBookingPanelProps {
  villa: Villa;
  initialCheckIn?: string;
  initialCheckOut?: string;
}

export function StickyBookingPanel({
  villa,
  initialCheckIn = '',
  initialCheckOut = '',
}: StickyBookingPanelProps) {
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(Math.min(4, villa.maxGuests));
  const [specialRequests, setSpecialRequests] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return villa.minimumNights;
    const diff = differenceInCalendarDays(new Date(checkOut), new Date(checkIn));
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut, villa.minimumNights]);

  const accommodationTotal = nights * villa.nightlyRateGbp;
  const conciergeFee = Math.round(accommodationTotal * 0.05);
  const grandTotal = accommodationTotal + villa.cleaningFeeGbp + conciergeFee;

  const handleRequestBooking = () => {
    setValidationError(null);
    if (!checkIn || !checkOut) {
      setValidationError('Please select both arrival and departure dates.');
      return;
    }
    if (nights < villa.minimumNights) {
      setValidationError(`Minimum stay for ${villa.name} is ${villa.minimumNights} nights.`);
      return;
    }
    setSubmittedRef(`AUR-${villa.id.slice(-2).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <aside className="border border-[#E7E3DA] bg-[#FFFFFF] p-6 lg:sticky lg:top-28">
      <div className="flex items-baseline justify-between border-b border-[#E7E3DA] pb-4">
        <div>
          <span className="font-editorial text-3xl text-[#171916]">
            {formatCurrencyGbp(villa.nightlyRateGbp)}
          </span>
          <span className="ml-1 text-xs text-[#858B78]">/ night</span>
        </div>
        <span className="text-xs font-medium tracking-[0.08em] uppercase text-[#858B78]">
          Min. {villa.minimumNights} nights
        </span>
      </div>

      {submittedRef ? (
        <div className="mt-6 border border-[#858B78]/40 bg-[#F7F5EF] p-5">
          <div className="flex items-center gap-2 text-[#171916]">
            <CheckCircle2 className="h-5 w-5 text-[#C6A46A]" aria-hidden="true" />
            <h3 className="font-editorial text-xl">Reservation Inquiry Logged</h3>
          </div>
          <p className="mt-2 text-sm text-[#343832]">
            Reference <strong className="font-medium text-[#171916]">{submittedRef}</strong> has
            been prepared for our Mayfair concierge desk. No payment has been charged in this
            preview.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4 w-full"
            onClick={() => setSubmittedRef(null)}
          >
            Adjust Dates
          </Button>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="booking-checkin"
                className="mb-1 block text-[11px] font-medium tracking-[0.1em] uppercase text-[#343832]"
              >
                Arrival
              </label>
              <input
                id="booking-checkin"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full border border-[#E7E3DA] bg-[#F7F5EF]/40 px-3 py-2 text-sm text-[#171916]"
              />
            </div>
            <div>
              <label
                htmlFor="booking-checkout"
                className="mb-1 block text-[11px] font-medium tracking-[0.1em] uppercase text-[#343832]"
              >
                Departure
              </label>
              <input
                id="booking-checkout"
                type="date"
                value={checkOut}
                min={checkIn || undefined}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full border border-[#E7E3DA] bg-[#F7F5EF]/40 px-3 py-2 text-sm text-[#171916]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="booking-guests"
              className="mb-1 block text-[11px] font-medium tracking-[0.1em] uppercase text-[#343832]"
            >
              Guests (Max {villa.maxGuests})
            </label>
            <select
              id="booking-guests"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full border border-[#E7E3DA] bg-[#F7F5EF]/40 px-3 py-2 text-sm text-[#171916]"
            >
              {Array.from({ length: villa.maxGuests }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="booking-notes"
              className="mb-1 block text-[11px] font-medium tracking-[0.1em] uppercase text-[#343832]"
            >
              Concierge Notes (Optional)
            </label>
            <textarea
              id="booking-notes"
              rows={2}
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="Private chef, helicopter transfer, or arrival preferences..."
              className="w-full border border-[#E7E3DA] bg-[#F7F5EF]/40 px-3 py-2 text-sm text-[#171916] placeholder:text-[#858B78]"
            />
          </div>

          {validationError && (
            <p role="alert" className="text-xs text-red-700">
              {validationError}
            </p>
          )}

          {nights > 0 && (
            <div className="space-y-2 border-t border-[#E7E3DA] pt-4 text-sm text-[#343832]">
              <div className="flex justify-between">
                <span>
                  {formatCurrencyGbp(villa.nightlyRateGbp)} × {nights} nights
                </span>
                <span>{formatCurrencyGbp(accommodationTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Estate preparation &amp; linen</span>
                <span>{formatCurrencyGbp(villa.cleaningFeeGbp)}</span>
              </div>
              <div className="flex justify-between">
                <span>Private concierge service (5%)</span>
                <span>{formatCurrencyGbp(conciergeFee)}</span>
              </div>
              <div className="flex justify-between border-t border-[#E7E3DA] pt-3 font-medium text-[#171916]">
                <span>Estimated Total</span>
                <span className="font-editorial text-xl">{formatCurrencyGbp(grandTotal)}</span>
              </div>
            </div>
          )}

          <Button variant="primary" size="lg" className="w-full" onClick={handleRequestBooking}>
            Request Direct Reservation
          </Button>

          <p className="flex items-center justify-center gap-1.5 text-xs text-[#858B78]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#C6A46A]" aria-hidden="true" />
            Direct booking rate — zero OTA commission
          </p>
        </div>
      )}
    </aside>
  );
}
