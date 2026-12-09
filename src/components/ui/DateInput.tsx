import { useEffect, useRef, useState } from 'react';
import { Calendar } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface DateInputProps {
  id: string;
  value: string; // ISO YYYY-MM-DD or ''
  onChange: (isoDate: string) => void;
  min?: string; // ISO YYYY-MM-DD
  className?: string;
}

function isoToDisplay(iso: string): string {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

function digitsToDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function displayToIso(display: string): string | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(display);
  if (!match) return null;
  const [, dStr, mStr, yStr] = match;
  const day = Number(dStr);
  const month = Number(mStr);
  const year = Number(yStr);
  if (month < 1 || month > 12 || day < 1 || day > 31 || year < 1900) return null;
  const dt = new Date(year, month - 1, day);
  if (dt.getFullYear() !== year || dt.getMonth() !== month - 1 || dt.getDate() !== day) {
    return null;
  }
  return `${yStr}-${mStr}-${dStr}`;
}

export function DateInput({ id, value, onChange, min, className }: DateInputProps) {
  const [text, setText] = useState(() => isoToDisplay(value));
  const nativePickerRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setText(isoToDisplay(value));
  }, [value]);

  const handleTextChange = (raw: string) => {
    const formatted = digitsToDisplay(raw);
    setText(formatted);
    if (formatted === '') {
      onChange('');
      return;
    }
    const iso = displayToIso(formatted);
    if (iso) {
      onChange(iso);
    }
  };

  const openPicker = () => {
    const el = nativePickerRef.current;
    if (!el) return;
    if ('showPicker' in el && typeof el.showPicker === 'function') {
      el.showPicker();
    } else {
      el.click();
    }
  };

  return (
    <div className="relative flex items-center">
      <input
        id={id}
        type="text"
        inputMode="numeric"
        maxLength={10}
        value={text}
        onChange={(e) => handleTextChange(e.target.value)}
        placeholder="DD/MM/YYYY"
        className={cn(
          'w-full border border-[#EAE0D0] bg-[#FAF6EE]/50 py-2.5 pr-9 pl-3 text-sm text-[#241B13] placeholder:text-[#5B4632]/55 focus:border-[#5B4632]',
          className
        )}
      />
      <button
        type="button"
        onClick={openPicker}
        aria-label="Open calendar picker"
        className="absolute right-2.5 text-[#5B4632] hover:text-[#C8792C] cursor-pointer"
      >
        <Calendar className="h-4 w-4" aria-hidden="true" />
      </button>
      <input
        ref={nativePickerRef}
        type="date"
        tabIndex={-1}
        aria-hidden="true"
        value={value}
        min={min}
        onChange={(e) => onChange(e.target.value)}
        className="pointer-events-none absolute inset-0 h-0 w-0 opacity-0"
      />
    </div>
  );
}
