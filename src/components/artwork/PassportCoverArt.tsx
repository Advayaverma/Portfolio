import { motion, useReducedMotion } from "framer-motion";

interface PassportCoverArtProps {
  isTilting: boolean;
  onOpen: () => void;
}

const SUNBURST_ANGLES = Array.from({ length: 40 }, (_, i) => (i * 360) / 40);

function buildGuillochePath(
  cx: number,
  cy: number,
  baseR: number,
  amplitude: number,
  lobes: number,
  steps = 180
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const r = baseR + Math.sin(theta * lobes) * amplitude;
    const x = cx + Math.cos(theta) * r;
    const y = cy + Math.sin(theta) * r;
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return `${pts.join(" ")} Z`;
}

const GUILLOCHE_OUTER = buildGuillochePath(158, 213, 92, 4.2, 24);
const GUILLOCHE_MID = buildGuillochePath(158, 213, 81, 3.2, 18);
const GUILLOCHE_INNER = buildGuillochePath(158, 213, 56, 2.5, 16);

interface PassportCoverArtworkProps {
  showPrompt?: boolean;
  svgPreserveAspectRatio?: string;
}

export function PassportCoverArtwork({
  showPrompt = true,
  svgPreserveAspectRatio = "xMidYMid meet",
}: PassportCoverArtworkProps) {
  return (
    <>
      {/* Left stitched spine hinge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-4 w-[2px]"
        style={{
          background:
            "linear-gradient(to right, rgba(22,10,4,0.55), rgba(255,220,185,0.1))",
        }}
      />

      {/* Debossed perimeter trim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[10px] left-[24px] rounded-[2px_12px_12px_2px] border border-[#D2AF82]/22"
      />

      {/* Cover SVG: Sunburst, Guilloche Rosette, Curved Foil Typography */}
      <svg
        viewBox="0 0 300 426"
        preserveAspectRatio={svgPreserveAspectRatio}
        className="h-full w-full select-none"
        aria-hidden="true"
      >
        <defs>
          <path id="cover-arc-top" d="M 88,213 A 70,70 0 0,1 228,213" />
          <path id="cover-arc-bottom" d="M 86,213 A 72,72 0 0,0 230,213" />
        </defs>

        {/* 40 Radial Sunburst Hairlines */}
        <g stroke="rgba(202, 164, 114, 0.18)" strokeWidth="0.8">
          {SUNBURST_ANGLES.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 158 + Math.cos(rad) * 26;
            const y1 = 213 + Math.sin(rad) * 26;
            const x2 = 158 + Math.cos(rad) * 260;
            const y2 = 213 + Math.sin(rad) * 260;
            return (
              <line
                key={deg}
                x1={x1.toFixed(1)}
                y1={y1.toFixed(1)}
                x2={x2.toFixed(1)}
                y2={y2.toFixed(1)}
              />
            );
          })}
        </g>

        {/* Guilloche Rosette Seal */}
        <g fill="none" stroke="rgba(206, 170, 122, 0.44)" strokeWidth="0.9">
          <path d={GUILLOCHE_OUTER} />
          <path d={GUILLOCHE_MID} strokeOpacity="0.65" />
          <circle cx="158" cy="213" r="64" strokeOpacity="0.45" />
          <path d={GUILLOCHE_INNER} strokeOpacity="0.55" />
        </g>

        {/* Circular Foil Text */}
        <text
          fill="rgba(222, 189, 145, 0.78)"
          fontSize="7.5"
          fontWeight="600"
          letterSpacing="2.6"
        >
          <textPath href="#cover-arc-top" startOffset="50%" textAnchor="middle">
            ADVAYA VERMA
          </textPath>
        </text>
        <text
          fill="rgba(222, 189, 145, 0.78)"
          fontSize="7.2"
          fontWeight="600"
          letterSpacing="2.2"
        >
          <textPath
            href="#cover-arc-bottom"
            startOffset="50%"
            textAnchor="middle"
          >
            PORTFOLIO PASSPORT
          </textPath>
        </text>

        {/* Center Embossed Bronze Monogram Medallion */}
        <circle
          cx="158"
          cy="213"
          r="26"
          fill="rgba(160, 124, 84, 0.25)"
          stroke="rgba(218, 184, 138, 0.55)"
          strokeWidth="1.2"
        />
        <circle
          cx="158"
          cy="213"
          r="20"
          fill="none"
          stroke="rgba(218, 184, 138, 0.35)"
          strokeWidth="0.8"
          strokeDasharray="2 2"
        />
        <path
          d="M148 221L154.5 204H159.5L166 221M150.8 215.5H163.2"
          fill="none"
          stroke="rgba(232, 200, 156, 0.85)"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="169" cy="206" r="2.2" fill="rgba(218, 184, 138, 0.7)" />
      </svg>

      {/* Subtle tactile prompt at bottom right inside deboss */}
      {showPrompt && (
        <span className="font-mono-tech pointer-events-none absolute right-5 bottom-4 text-[9px] tracking-[0.18em] text-[#D8B992]/75 uppercase transition-opacity group-hover:text-[#F0D9B8]">
          Tap to open
        </span>
      )}
    </>
  );
}

export function PassportCoverArt({ isTilting, onOpen }: PassportCoverArtProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex flex-col items-center justify-center">
      <motion.button
        type="button"
        onClick={onOpen}
        aria-label="Open Advaya Verma Portfolio Passport"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
        animate={
          isTilting
            ? {
                opacity: 1,
                y: -6,
                rotateZ: -8,
                scale: 1.03,
              }
            : {
                opacity: 1,
                y: 0,
                rotateZ: 0,
                scale: 1,
              }
        }
        whileHover={
          prefersReducedMotion || isTilting
            ? undefined
            : { rotateZ: -2.5, y: -3 }
        }
        whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="leather-cover-surface group relative aspect-[1/1.42] w-[min(312px,78vw,43dvh)] cursor-pointer overflow-hidden rounded-[4px_18px_18px_4px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A44D]"
      >
        <PassportCoverArtwork />
      </motion.button>
    </div>
  );
}
