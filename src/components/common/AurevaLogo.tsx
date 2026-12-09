export interface AurevaLogoProps {
  className?: string;
}

export function AurevaLogo({ className = '' }: AurevaLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
      >
        <defs>
          <linearGradient id="aurevaGold" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FAF6EE" />
            <stop offset="50%" stopColor="#F4D9A0" />
            <stop offset="100%" stopColor="#C8792C" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" fill="#241B13" />
        <rect
          x="3.5"
          y="3.5"
          width="57"
          height="57"
          rx="10.5"
          stroke="url(#aurevaGold)"
          strokeOpacity="0.75"
          strokeWidth="1.2"
        />
        <rect
          x="7"
          y="7"
          width="50"
          height="50"
          rx="8"
          stroke="#F4D9A0"
          strokeOpacity="0.25"
          strokeWidth="0.8"
        />
        <path d="M32 9L34.5 11.5L32 14L29.5 11.5L32 9Z" fill="#F4D9A0" />
        <path
          d="M32 16L17.5 48H22.2L26.2 38.8H37.8L41.8 48H46.5L32 16ZM27.9 34.6L32 25L36.1 34.6H27.9Z"
          fill="url(#aurevaGold)"
        />
        <line
          x1="16"
          y1="48.5"
          x2="23.5"
          y2="48.5"
          stroke="#F4D9A0"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <line
          x1="40.5"
          y1="48.5"
          x2="48"
          y2="48.5"
          stroke="#F4D9A0"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <line
          x1="21"
          y1="52.5"
          x2="43"
          y2="52.5"
          stroke="#C8792C"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      <div className="inline-flex flex-col items-center">
        <span className="font-editorial text-2xl font-semibold tracking-[0.28em] text-[#FAF6EE] leading-none">
          AUREVA
        </span>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="h-[1px] w-5 bg-gradient-to-r from-transparent to-[#F4D9A0]" />
          <span className="text-[9px] font-semibold tracking-[0.3em] uppercase text-[#F4D9A0]">
            Luxury Villas
          </span>
          <span className="h-[1px] w-5 bg-gradient-to-l from-transparent to-[#F4D9A0]" />
        </div>
      </div>
    </div>
  );
}
