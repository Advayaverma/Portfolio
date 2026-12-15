export function EngravedPortraitSvg() {
  return (
    <div className="relative h-[86px] w-[70px] shrink-0 select-none sm:h-[94px] sm:w-[76px]">
      <div className="h-full w-full overflow-hidden rounded-[6px] border border-[#D8CFC0] bg-[#F3EDE0] p-1">
        <svg
          viewBox="0 0 80 100"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Vintage engraved backdrop lines */}
          <g stroke="#C6B597" strokeWidth="0.6" strokeOpacity="0.45">
            <line x1="8" y1="18" x2="72" y2="18" />
            <line x1="8" y1="24" x2="72" y2="24" />
            <line x1="8" y1="30" x2="72" y2="30" />
            <line x1="8" y1="36" x2="72" y2="36" />
            <line x1="8" y1="42" x2="72" y2="42" />
            <line x1="8" y1="48" x2="72" y2="48" />
          </g>

          {/* Stippled sepia silhouette bust */}
          <path
            d="M16 96c2-15 11-22 24-22s22 7 24 22Z"
            fill="#C79E5B"
            fillOpacity="0.28"
            stroke="#8B6834"
            strokeWidth="1.2"
          />
          <path
            d="M34 64v11c0 3 12 3 12 0V64"
            fill="#F3EDE0"
            stroke="#8B6834"
            strokeWidth="1.1"
          />
          <ellipse
            cx="40"
            cy="44"
            rx="14"
            ry="17"
            fill="#EEDCB8"
            fillOpacity="0.7"
            stroke="#8B6834"
            strokeWidth="1.2"
          />
          {/* Hairline & stylized explorer/engineer features */}
          <path
            d="M26 42c0-11 6-18 14-18s14 6 14 16c-3-4-7-6-13-6s-11 2-15 8Z"
            fill="#8B6834"
            fillOpacity="0.65"
          />
          <path
            d="M32 45c2-1 4-1 5 0M43 45c2-1 4-1 5 0M36 53c2.5 1.5 5.5 1.5 8 0"
            fill="none"
            stroke="#7A5A2A"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          {/* Collar line */}
          <path
            d="M31 75l9 8 9-8"
            fill="none"
            stroke="#7A5A2A"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Overlapping Gold Foil Seal */}
      <svg
        viewBox="0 0 44 44"
        className="absolute -bottom-2.5 -left-2.5 h-10 w-10 drop-shadow-[0_1px_2px_rgba(60,40,15,0.18)]"
        aria-hidden="true"
      >
        <circle
          cx="22"
          cy="22"
          r="15"
          fill="#E5C068"
          stroke="#9E7622"
          strokeWidth="1.3"
        />
        <circle
          cx="22"
          cy="22"
          r="11.5"
          fill="none"
          stroke="#9E7622"
          strokeWidth="0.8"
          strokeDasharray="2 1.5"
        />
        <path
          d="M6 26h32l-2 6H8Z"
          fill="#C89B3C"
          stroke="#7E5C16"
          strokeWidth="0.8"
        />
        <text
          x="22"
          y="20"
          textAnchor="middle"
          fill="#5C410C"
          fontSize="6.4"
          fontWeight="700"
        >
          8.1
        </text>
        <text
          x="22"
          y="30.6"
          textAnchor="middle"
          fill="#FFF8E6"
          fontSize="4.6"
          fontWeight="700"
          letterSpacing="0.5"
        >
          VIT-AP
        </text>
      </svg>
    </div>
  );
}

export function VerificationInkStamp() {
  return (
    <svg
      viewBox="0 0 72 72"
      className="stamp-ink h-12 w-12 shrink-0 -rotate-6 select-none opacity-65 sm:h-14 sm:w-14"
      aria-hidden="true"
    >
      <defs>
        <path id="verify-top" d="M 14,36 A 22,22 0 0,1 58,36" />
        <path id="verify-bot" d="M 13,38 A 23,23 0 0,0 59,38" />
      </defs>
      <circle
        cx="36"
        cy="36"
        r="31"
        fill="none"
        stroke="#5A5850"
        strokeWidth="1.6"
      />
      <circle
        cx="36"
        cy="36"
        r="26"
        fill="none"
        stroke="#5A5850"
        strokeWidth="0.9"
        strokeDasharray="2 2"
      />
      <circle
        cx="36"
        cy="36"
        r="15"
        fill="none"
        stroke="#5A5850"
        strokeWidth="0.9"
      />
      <text
        fill="#5A5850"
        fontSize="5.4"
        fontWeight="700"
        letterSpacing="1.2"
      >
        <textPath href="#verify-top" startOffset="50%" textAnchor="middle">
          PORTFOLIO · 2026
        </textPath>
      </text>
      <text
        fill="#5A5850"
        fontSize="5.2"
        fontWeight="600"
        letterSpacing="1.1"
      >
        <textPath href="#verify-bot" startOffset="50%" textAnchor="middle">
          ADVAYA VERMA
        </textPath>
      </text>
      <text
        x="36"
        y="38.5"
        textAnchor="middle"
        fill="#5A5850"
        fontSize="5.2"
        fontWeight="700"
        letterSpacing="0.8"
      >
        ON RECORD
      </text>
    </svg>
  );
}

export function ChecklistSealIcon({ active }: { active: boolean }) {
  if (!active) {
    return (
      <span
        aria-hidden="true"
        className="inline-block h-3.5 w-3.5 rounded-full border border-[#DDD7CA]"
      />
    );
  }
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4 shrink-0 text-[#5C554C]"
      aria-hidden="true"
    >
      <circle
        cx="10"
        cy="10"
        r="8.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="1.8 1.4"
      />
      <circle
        cx="10"
        cy="10"
        r="5.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M7.6 10.2l1.6 1.6 3.4-3.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
