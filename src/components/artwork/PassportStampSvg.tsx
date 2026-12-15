import type { PassportStamp, StampInk, StampMotif } from "../../data/passportMapping";

interface PassportStampSvgProps {
  stamp: PassportStamp;
  className?: string;
  size?: "grid" | "compact" | "fanned" | "mini";
}

const INK_HEX: Record<StampInk, string> = {
  crimson: "#CE3E56",
  marigold: "#D4811A",
  terracotta: "#D94C40",
  cobalt: "#3569B8",
  emerald: "#2A7555",
};

function StampMotifIcon({
  motif,
  color,
}: {
  motif: StampMotif;
  color: string;
}) {
  switch (motif) {
    case "medical":
      return (
        <g stroke={color} strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M50 38v22M39 49h22" strokeWidth="2.6" />
          <path d="M32 64h7l4-8 6 14 5-10 4 4h10" />
        </g>
      );
    case "graph":
      return (
        <g stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round">
          <line x1="36" y1="54" x2="50" y2="40" />
          <line x1="50" y1="40" x2="64" y2="54" />
          <line x1="36" y1="54" x2="64" y2="54" />
          <line x1="50" y1="40" x2="50" y2="66" />
          <circle cx="50" cy="40" r="3.6" fill={color} fillOpacity="0.22" />
          <circle cx="36" cy="54" r="3.6" fill={color} fillOpacity="0.22" />
          <circle cx="64" cy="54" r="3.6" fill={color} fillOpacity="0.22" />
          <circle cx="50" cy="66" r="3.2" fill={color} fillOpacity="0.22" />
        </g>
      );
    case "database":
      return (
        <g stroke={color} strokeWidth="1.6" fill="none">
          <ellipse cx="50" cy="41" rx="14" ry="4.5" />
          <path d="M36 41v20c0 2.5 6.3 4.5 14 4.5s14-2 14-4.5V41" />
          <path d="M36 48c0 2.5 6.3 4.5 14 4.5s14-2 14-4.5" />
          <path d="M36 55c0 2.5 6.3 4.5 14 4.5s14-2 14-4.5" />
        </g>
      );
    case "book":
      return (
        <g stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round">
          <path d="M50 42c-4-3-10-4-16-2v22c6-2 12-1 16 2 4-3 10-4 16-2V40c-6-2-12-1-16 2Z" />
          <line x1="50" y1="42" x2="50" y2="64" />
          <path d="M39 47h6M39 52h6M55 47h6M55 52h6" strokeLinecap="round" />
        </g>
      );
    case "search":
      return (
        <g stroke={color} strokeWidth="1.7" fill="none" strokeLinecap="round">
          <circle cx="46" cy="48" r="10.5" />
          <line x1="53.5" y1="55.5" x2="63" y2="65" strokeWidth="2.4" />
          <path d="M41 48h10M46 43v10" strokeWidth="1.3" strokeOpacity="0.7" />
        </g>
      );
    case "layers":
      return (
        <g stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round">
          <polygon points="50,36 66,44 50,52 34,44" fill={color} fillOpacity="0.14" />
          <polyline points="34,51 50,59 66,51" />
          <polyline points="34,58 50,66 66,58" />
        </g>
      );
    case "scan":
      return (
        <g stroke={color} strokeWidth="1.7" fill="none" strokeLinecap="round">
          <path d="M36 44v-6h6M58 38h6v6M36 58v6h6M58 64h6v-6" />
          <line x1="34" y1="51" x2="66" y2="51" strokeDasharray="2.5 2.5" />
          <path d="M42 45h16M42 57h12" strokeWidth="1.4" />
        </g>
      );
    case "chart":
      return (
        <g stroke={color} strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="34,61 44,50 51,55 65,40" />
          <polyline points="58,40 65,40 65,47" />
          <line x1="34" y1="64" x2="66" y2="64" strokeOpacity="0.65" />
        </g>
      );
    case "flask":
      return (
        <g stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round">
          <path d="M45 37h10M47 37v8l-9 15a3 3 0 0 0 2.6 4.5h18.8a3 3 0 0 0 2.6-4.5l-9-15v-8" />
          <path d="M41 56h18" strokeDasharray="2 2" />
        </g>
      );
    case "award":
      return (
        <g stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round">
          <circle cx="50" cy="46" r="10.5" fill={color} fillOpacity="0.12" />
          <path d="M44 55l-2 11 8-4 8 4-2-11" />
          <path d="M50 41l1.5 3 3.2.5-2.3 2.3.5 3.2-2.9-1.5-2.9 1.5.5-3.2-2.3-2.3 3.2-.5Z" />
        </g>
      );
    case "nodes":
      return (
        <g stroke={color} strokeWidth="1.6" fill="none">
          <polygon points="50,36 62,43 62,57 50,64 38,57 38,43" />
          <line x1="44" y1="45" x2="56" y2="45" />
          <line x1="44" y1="55" x2="56" y2="55" />
          <line x1="45" y1="41" x2="45" y2="59" />
          <line x1="55" y1="41" x2="55" y2="59" />
        </g>
      );
    case "trophy":
      return (
        <g stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round">
          <path d="M41 38h18v10a9 9 0 0 1-18 0V38Z" fill={color} fillOpacity="0.12" />
          <path d="M41 41h-5a3 3 0 0 0 0 6h5M59 41h5a3 3 0 0 1 0 6h-5" />
          <line x1="50" y1="57" x2="50" y2="63" />
          <path d="M43 63h14" strokeLinecap="round" />
        </g>
      );
    case "cube":
      return (
        <g stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round">
          <polygon
            points="50,36 64,44 64,58 50,66 36,58 36,44"
            fill={color}
            fillOpacity="0.12"
          />
          <polyline points="36,44 50,52 64,44" />
          <line x1="50" y1="52" x2="50" y2="66" />
        </g>
      );
  }
}

export function PassportStampSvg({
  stamp,
  className = "",
  size = "grid",
}: PassportStampSvgProps) {
  const color = INK_HEX[stamp.ink];
  const uid = `stamp-${stamp.id}-${size}`;
  const dimensions =
    size === "mini"
      ? "h-12 w-12"
      : size === "compact"
        ? "h-[66px] w-[66px] sm:h-[74px] sm:w-[74px]"
        : size === "fanned"
          ? "h-24 w-24 sm:h-28 sm:w-28"
          : "h-[86px] w-[86px] sm:h-[98px] sm:w-[98px]";

  return (
    <svg
      viewBox="0 0 100 100"
      className={`stamp-ink select-none ${dimensions} ${className}`}
      style={{ transform: `rotate(${stamp.tiltDeg}deg)` }}
      aria-hidden="true"
    >
      <defs>
        <path id={`${uid}-top`} d="M 18,50 A 32,32 0 0,1 82,50" />
        <path id={`${uid}-bot`} d="M 16,52 A 34,34 0 0,0 84,52" />
      </defs>

      {/* Outer geometric stamp frame */}
      {stamp.shape === "circle" && (
        <g fill="none" stroke={color}>
          <circle cx="50" cy="50" r="44" strokeWidth="2.1" strokeOpacity="0.88" />
          <circle
            cx="50"
            cy="50"
            r="39"
            strokeWidth="1.1"
            strokeDasharray="2.5 2.5"
            strokeOpacity="0.75"
          />
          <circle cx="50" cy="50" r="24" strokeWidth="1" strokeOpacity="0.45" />
        </g>
      )}

      {stamp.shape === "scalloped" && (
        <g fill="none" stroke={color}>
          <rect
            x="10"
            y="10"
            width="80"
            height="80"
            rx="10"
            strokeWidth="2.2"
            strokeDasharray="4 2.5"
            strokeOpacity="0.88"
          />
          <rect
            x="16"
            y="16"
            width="68"
            height="68"
            rx="6"
            strokeWidth="1.1"
            strokeOpacity="0.55"
          />
        </g>
      )}

      {stamp.shape === "hexagon" && (
        <g fill="none" stroke={color}>
          <polygon
            points="50,6 88,28 88,72 50,94 12,72 12,28"
            strokeWidth="2.1"
            strokeOpacity="0.88"
          />
          <polygon
            points="50,12 82,31 82,69 50,88 18,69 18,31"
            strokeWidth="1.1"
            strokeDasharray="3 2"
            strokeOpacity="0.65"
          />
        </g>
      )}

      {stamp.shape === "shield" && (
        <g fill="none" stroke={color}>
          <path
            d="M16,18 Q50,8 84,18 L84,56 Q84,82 50,92 Q16,82 16,56 Z"
            strokeWidth="2.1"
            strokeOpacity="0.88"
          />
          <path
            d="M22,23 Q50,15 78,23 L78,54 Q78,76 50,85 Q22,76 22,54 Z"
            strokeWidth="1.0"
            strokeDasharray="2.5 2"
            strokeOpacity="0.6"
          />
        </g>
      )}

      {stamp.shape === "triangle" && (
        <g fill="none" stroke={color}>
          <path
            d="M50,10 L90,82 Q92,86 87,86 L13,86 Q8,86 10,82 Z"
            strokeWidth="2.1"
            strokeLinejoin="round"
            strokeOpacity="0.88"
          />
          <path
            d="M50,19 L82,79 L18,79 Z"
            strokeWidth="1.0"
            strokeDasharray="2.5 2"
            strokeOpacity="0.6"
          />
        </g>
      )}

      {/* Subtle corner stars */}
      <circle cx="20" cy="50" r="1.3" fill={color} fillOpacity="0.65" />
      <circle cx="80" cy="50" r="1.3" fill={color} fillOpacity="0.65" />

      {/* Center vector motif */}
      <g transform={stamp.shape === "triangle" ? "translate(0, 7)" : undefined}>
        <StampMotifIcon motif={stamp.motif} color={color} />
      </g>

      {/* Curved or anchored stamp title & subtitle */}
      {stamp.shape === "circle" ? (
        <>
          <text
            fill={color}
            fontSize="7.4"
            fontWeight="700"
            letterSpacing="1.3"
          >
            <textPath href={`#${uid}-top`} startOffset="50%" textAnchor="middle">
              {stamp.stampTitle}
            </textPath>
          </text>
          <text
            fill={color}
            fontSize="6.4"
            fontWeight="600"
            letterSpacing="1.1"
            opacity="0.85"
          >
            <textPath href={`#${uid}-bot`} startOffset="50%" textAnchor="middle">
              {stamp.stampSub}
            </textPath>
          </text>
        </>
      ) : (
        <>
          <text
            x="50"
            y={stamp.shape === "triangle" ? "35" : "29"}
            textAnchor="middle"
            fill={color}
            fontSize={stamp.shape === "triangle" ? "6.2" : "7.2"}
            fontWeight="700"
            letterSpacing="1.1"
          >
            {stamp.stampTitle}
          </text>
          <text
            x="50"
            y={stamp.shape === "triangle" ? "76" : "77"}
            textAnchor="middle"
            fill={color}
            fontSize="6.2"
            fontWeight="600"
            letterSpacing="1.1"
            opacity="0.85"
          >
            {stamp.stampSub}
          </text>
        </>
      )}
    </svg>
  );
}
