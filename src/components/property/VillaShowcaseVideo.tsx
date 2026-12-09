import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';

export interface VillaShowcaseVideoProps {
  villaName: string;
  images: string[];
}

const SPACE_LABELS = [
  'Exterior & Grounds',
  'Living Room',
  'Kitchen & Dining',
  'Bedroom Suite',
  'Bathroom',
];

export function VillaShowcaseVideo({ villaName, images }: VillaShowcaseVideoProps) {
  const slides = images.slice(0, 5);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [isPlaying, slides.length]);

  if (slides.length === 0) return null;

  return (
    <section className="mt-6">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C8792C]">
            Cinematic Residence Film
          </p>
          <h2 className="mt-1 font-editorial text-2xl text-[#241B13] sm:text-3xl">
            {villaName} — Visual Tour
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-full border border-[#5B4632]/30 bg-[#FFFFFF] px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#241B13] shadow-sm transition-colors hover:border-[#5B4632] hover:bg-[#FAF6EE]"
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5 text-[#C8792C]" aria-hidden="true" />
              Pause Film
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 text-[#C8792C]" aria-hidden="true" />
              Play Film
            </>
          )}
        </button>
      </div>

      <div className="relative h-[280px] w-full overflow-hidden rounded-2xl border border-[#EAE0D0] bg-[#241B13] shadow-[0_18px_45px_-12px_rgba(36,27,19,0.25)] sm:h-[360px] lg:h-[420px]">
        {slides.map((src, idx) => {
          const isActive = idx === activeIndex;
          return (
            <img
              key={`${src}-${idx}`}
              src={src}
              alt={`${villaName} — ${SPACE_LABELS[idx] ?? `Space ${idx + 1}`}`}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1800ms] ease-out ${
                isActive ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
            />
          );
        })}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241B13]/75 via-transparent to-[#241B13]/20" />

        <div className="absolute right-5 bottom-5 left-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#F4D9A0]">
              Now Showing · 0{activeIndex + 1} / 0{slides.length}
            </p>
            <p className="mt-0.5 font-editorial text-xl text-[#FAF6EE] sm:text-2xl">
              {SPACE_LABELS[activeIndex] ?? `Space ${activeIndex + 1}`}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Jump to ${SPACE_LABELS[idx] ?? `Space ${idx + 1}`}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-8 bg-[#F4D9A0]' : 'w-3 bg-[#FAF6EE]/40 hover:bg-[#FAF6EE]/70'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
