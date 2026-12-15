import { motion, useReducedMotion } from "framer-motion";
import {
  ARCHWAY_HIGHLIGHTS,
  type ArchwayHighlight,
  type PastelCardTone,
  type ProjectItem,
} from "../../data/passportMapping";

interface ArchwayHighlightsProps {
  onSelectProject: (project: ProjectItem) => void;
  selectedRank?: number;
}

const TONE_CLASSES: Record<
  PastelCardTone,
  { bg: string; border: string; badge: string; accent: string }
> = {
  ice: {
    bg: "bg-[#DDE8FA]",
    border: "border-[#B9CEF2]",
    badge: "text-[#295AA6]",
    accent: "#4A7EC7",
  },
  lilac: {
    bg: "bg-[#EAE6F7]",
    border: "border-[#CCC4EA]",
    badge: "text-[#544099]",
    accent: "#6C56B8",
  },
  butter: {
    bg: "bg-[#FBF2DF]",
    border: "border-[#E8D5AE]",
    badge: "text-[#9A6314]",
    accent: "#C5862A",
  },
  mint: {
    bg: "bg-[#DFF3F0]",
    border: "border-[#B3DFD8]",
    badge: "text-[#1E7266]",
    accent: "#2C8E80",
  },
  rose: {
    bg: "bg-[#FBEAE9]",
    border: "border-[#EDC4C1]",
    badge: "text-[#A63D3B]",
    accent: "#C85553",
  },
};

const CARD_POSITIONS: Record<number, string> = {
  2: "top-[21%] left-[2%]",
  3: "top-[3%] left-[31%]",
  4: "top-[25%] right-[2%]",
  1: "bottom-[9%] left-[3%]",
  5: "bottom-[17%] right-[3%]",
};

function SuitcaseCard({
  item,
  index,
  isSelected,
  onSelect,
}: {
  item: ArchwayHighlight;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const tone = TONE_CLASSES[item.tone];
  const positionClass = CARD_POSITIONS[item.rank] ?? "top-[20%] left-[10%]";
  const isFlagship = item.rank === 1;

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      initial={
        prefersReducedMotion
          ? false
          : { opacity: 0, y: 14, rotate: item.tiltDeg }
      }
      animate={{ opacity: 1, y: 0, rotate: item.tiltDeg }}
      whileHover={
        prefersReducedMotion
          ? undefined
          : { y: -3, rotate: item.tiltDeg * 0.55 }
      }
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      aria-label={`Inspect flagship project #${item.rank}: ${item.project.title}`}
      className={`group absolute ${positionClass} z-10 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A44D]`}
    >
      {/* Top retractable suitcase handle */}
      <div
        aria-hidden="true"
        className="mx-auto h-2 w-8 rounded-t-[5px] border-2 border-b-0"
        style={{ borderColor: tone.accent }}
      />

      {/* Suitcase body */}
      <div
        className={`relative rounded-[12px] border-[1.5px] ${tone.bg} ${tone.border} ${
          isFlagship ? "px-3.5 py-2.5 sm:px-4 sm:py-3" : "px-3 py-2 sm:px-3.5"
        } transition-shadow group-hover:shadow-md ${
          isSelected ? "ring-2 ring-[#9B7827] ring-offset-2 ring-offset-[#FBF9F2]" : ""
        }`}
      >
        <div className="flex items-center gap-2">
          <span
            className={`flex shrink-0 items-center justify-center rounded-full bg-white font-semibold shadow-xs ${tone.badge} ${
              isFlagship ? "h-8 w-8 text-xs" : "h-7 w-7 text-[11px]"
            } tabular-nums`}
          >
            #{item.rank}
          </span>
          <div className="min-w-0">
            <p
              className={`font-semibold text-[#161616] ${
                isFlagship ? "text-xs sm:text-sm" : "text-[11px] sm:text-xs"
              } leading-tight`}
            >
              {item.shortLabel}
            </p>
            <p className="text-[10px] leading-tight text-[#5A564E]">
              {item.subLabel}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom wheels */}
      <div
        aria-hidden="true"
        className="mx-3 flex justify-between px-1"
      >
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: tone.accent }}
        />
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: tone.accent }}
        />
      </div>
    </motion.button>
  );
}

const ARCH_SPOKES = Array.from({ length: 13 }, (_, i) => {
  const angle = Math.PI + (i / 12) * Math.PI;
  return {
    x1: 195 + Math.cos(angle) * 64,
    y1: 215 + Math.sin(angle) * 64,
    x2: 195 + Math.cos(angle) * 182,
    y2: 215 + Math.sin(angle) * 182,
  };
});

export function ArchwayHighlights({
  onSelectProject,
  selectedRank,
}: ArchwayHighlightsProps) {
  return (
    <div className="relative mx-auto flex h-full max-h-[450px] w-full max-w-[390px] items-end justify-center overflow-hidden">
      {/* Double-line gold portal archway */}
      <svg
        viewBox="0 0 390 420"
        className="pointer-events-none h-full w-full"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
      >
        {/* Outer double arch */}
        <path
          d="M 13,420 L 13,215 A 182,182 0 0,1 377,215 L 377,420"
          fill="none"
          stroke="#D8B75E"
          strokeWidth="1.25"
        />
        <path
          d="M 27,420 L 27,215 A 168,168 0 0,1 363,215 L 363,420"
          fill="none"
          stroke="#E2C572"
          strokeWidth="1"
        />
        {/* Concentric dashed inner bands */}
        <path
          d="M 55,420 L 55,215 A 140,140 0 0,1 335,215 L 335,420"
          fill="none"
          stroke="#E5CC85"
          strokeWidth="0.9"
          strokeDasharray="4 4"
        />
        <path
          d="M 85,420 L 85,215 A 110,110 0 0,1 305,215 L 305,420"
          fill="none"
          stroke="#E5CC85"
          strokeWidth="0.9"
        />

        {/* Radial spoke ticks */}
        <g stroke="#E5CC85" strokeWidth="0.85" strokeOpacity="0.7">
          {ARCH_SPOKES.map((spoke, i) => (
            <line
              key={i}
              x1={spoke.x1.toFixed(1)}
              y1={spoke.y1.toFixed(1)}
              x2={spoke.x2.toFixed(1)}
              y2={spoke.y2.toFixed(1)}
            />
          ))}
        </g>

        {/* Center narrow portal doorway */}
        <path
          d="M 131,420 L 131,215 A 64,64 0 0,1 259,215 L 259,420"
          fill="#FBF9F2"
          stroke="#D8B75E"
          strokeWidth="1.25"
        />
        <path
          d="M 143,420 L 143,215 A 52,52 0 0,1 247,215 L 247,420"
          fill="none"
          stroke="#E2C572"
          strokeWidth="1"
        />
      </svg>

      {/* 5 Floating Suitcase Project Cards */}
      {ARCHWAY_HIGHLIGHTS.map((item, idx) => (
        <SuitcaseCard
          key={item.project.title}
          item={item}
          index={idx}
          isSelected={selectedRank === item.rank}
          onSelect={() => onSelectProject(item.project)}
        />
      ))}
    </div>
  );
}
