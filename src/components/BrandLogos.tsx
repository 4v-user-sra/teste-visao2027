export function RecantoLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Recanto da Pizza"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="42"
          height="42"
          rx="10"
          fill="#11100D"
          stroke="#E5B23B"
          strokeWidth="1.5"
        />
        {/* Wood-fired brick oven arch */}
        <path
          d="M11 32V21C11 14.9249 15.9249 10 22 10C28.0751 10 33 14.9249 33 21V32"
          stroke="#FCE27C"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        {/* Oven hearth */}
        <path
          d="M9 32H35"
          stroke="#E5B23B"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        {/* Artisanal pizza slice / flame inside arch */}
        <path
          d="M22 15.5L28 28.5H16L22 15.5Z"
          fill="#E5B23B"
          fillOpacity="0.18"
          stroke="#F2C94C"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="22" cy="24" r="1.4" fill="#FCE27C" />
        <circle cx="20.2" cy="26.3" r="1" fill="#E5B23B" />
        <circle cx="23.8" cy="26.3" r="1" fill="#E5B23B" />
      </svg>
      <div className="leading-none">
        <div className="font-heading font-bold text-lg md:text-xl tracking-tight text-brand-ivory">
          Recanto da Pizza
        </div>
        <div className="text-[11px] uppercase tracking-[0.18em] text-brand-gold/85 font-semibold mt-1">
          Jundiaí · Desde 2005
        </div>
      </div>
    </div>
  );
}

export function V4Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="V4 Company"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="8"
          fill="#0C0C0E"
          stroke="#D91E2A"
          strokeWidth="1.5"
        />
        <path
          d="M9.5 13L15.2 27L21 13"
          stroke="#FAF6EE"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27.5 13L21.5 22.5H30.5M27.5 18.5V27"
          stroke="#D91E2A"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="leading-none">
        <div className="font-body font-extrabold text-sm md:text-base tracking-[0.12em] uppercase text-brand-ivory">
          V4 <span className="text-v4-red">Company</span>
        </div>
        <div className="text-[10px] uppercase tracking-[0.18em] text-brand-ivory/55 font-semibold mt-1">
          Assessoria de Growth
        </div>
      </div>
    </div>
  );
}
