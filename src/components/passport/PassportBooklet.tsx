import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  PASSPORT_STAMPS,
  type PassportStamp,
} from "../../data/passportMapping";
import {
  CapabilitiesBottomPage,
  EducationBottomPage,
  ExperienceTopPage,
  IdentityTopPage,
  StampHalfPage,
  SummaryBottomPage,
  type SpreadCallbacks,
} from "./PassportSpreads";

export type OpenSpreadKey =
  | "identity"
  | "stamps-1"
  | "stamps-2"
  | "stamps-3"
  | "record"
  | "summary";

const SPREAD_ORDER: readonly OpenSpreadKey[] = [
  "identity",
  "stamps-1",
  "stamps-2",
  "stamps-3",
  "record",
  "summary",
];

interface PassportBookletProps {
  spreadKey: OpenSpreadKey;
  callbacks: SpreadCallbacks;
}

function renderSpreadHalves(
  key: OpenSpreadKey,
  callbacks?: SpreadCallbacks
): { top: ReactNode; bottom: ReactNode } {
  const handleStampClick = callbacks
    ? (stamp: PassportStamp) => {
        if (stamp.kind === "project" && stamp.project) {
          callbacks.onSelectProject(stamp.project);
        } else if (stamp.kind === "certification" && stamp.certification) {
          callbacks.onSelectCertification(stamp.certification);
        }
      }
    : undefined;

  switch (key) {
    case "identity":
      return {
        top: <IdentityTopPage onOpenBio={callbacks?.onOpenBio} />,
        bottom: (
          <CapabilitiesBottomPage
            onSelectSkillCategory={callbacks?.onSelectSkillCategory}
          />
        ),
      };
    case "stamps-1":
      return {
        top: (
          <StampHalfPage
            stamps={PASSPORT_STAMPS.slice(0, 2)}
            onSelectStamp={handleStampClick}
          />
        ),
        bottom: (
          <StampHalfPage
            stamps={PASSPORT_STAMPS.slice(2, 4)}
            onSelectStamp={handleStampClick}
          />
        ),
      };
    case "stamps-2":
      return {
        top: (
          <StampHalfPage
            stamps={PASSPORT_STAMPS.slice(4, 6)}
            onSelectStamp={handleStampClick}
          />
        ),
        bottom: (
          <StampHalfPage
            stamps={PASSPORT_STAMPS.slice(6, 8)}
            onSelectStamp={handleStampClick}
          />
        ),
      };
    case "stamps-3":
      return {
        top: (
          <StampHalfPage
            stamps={PASSPORT_STAMPS.slice(8, 10)}
            onSelectStamp={handleStampClick}
          />
        ),
        bottom: (
          <StampHalfPage
            stamps={PASSPORT_STAMPS.slice(10, 12)}
            onSelectStamp={handleStampClick}
          />
        ),
      };
    case "record":
      return {
        top: (
          <ExperienceTopPage onOpenExperience={callbacks?.onOpenExperience} />
        ),
        bottom: (
          <EducationBottomPage onOpenEducation={callbacks?.onOpenEducation} />
        ),
      };
    case "summary":
      return {
        top: <IdentityTopPage onOpenBio={callbacks?.onOpenBio} />,
        bottom: <SummaryBottomPage onSelectStamp={handleStampClick} />,
      };
  }
}

export function PassportBooklet({
  spreadKey,
  callbacks,
}: PassportBookletProps) {
  const prefersReducedMotion = useReducedMotion();
  const [settledKey, setSettledKey] = useState<OpenSpreadKey>(spreadKey);
  const [flipState, setFlipState] = useState<{
    from: OpenSpreadKey;
    to: OpenSpreadKey;
    direction: "forward" | "backward";
    id: number;
  } | null>(null);
  const flipCounterRef = useRef(0);

  useEffect(() => {
    if (spreadKey === settledKey) return;

    if (prefersReducedMotion) {
      setSettledKey(spreadKey);
      setFlipState(null);
      return;
    }

    const fromIdx = SPREAD_ORDER.indexOf(settledKey);
    const toIdx = SPREAD_ORDER.indexOf(spreadKey);
    const direction = toIdx >= fromIdx ? "forward" : "backward";

    flipCounterRef.current += 1;
    setFlipState({
      from: settledKey,
      to: spreadKey,
      direction,
      id: flipCounterRef.current,
    });

    const timer = window.setTimeout(() => {
      setSettledKey(spreadKey);
      setFlipState(null);
    }, 540);

    return () => window.clearTimeout(timer);
  }, [spreadKey, settledKey, prefersReducedMotion]);

  const activeKey = flipState ? flipState.to : settledKey;
  const fromContent = flipState ? renderSpreadHalves(flipState.from) : null;
  const targetContent = renderSpreadHalves(activeKey, callbacks);

  const staticTop =
    flipState && flipState.direction === "forward" && fromContent
      ? fromContent.top
      : targetContent.top;
  const staticBottom =
    flipState && flipState.direction === "backward" && fromContent
      ? fromContent.bottom
      : targetContent.bottom;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="passport-stage-3d mx-auto w-[min(344px,88vw,40dvh)]"
    >
      {/* Espresso Leather Outer Bezel */}
      <div className="leather-bezel-frame relative aspect-[1/1.44] w-full rounded-[16px] p-[7px]">
        <div className="passport-preserve-3d relative flex h-full w-full flex-col">
          {/* Top Half Page */}
          <div className="relative h-1/2 w-full overflow-hidden rounded-t-[9px] rounded-b-[2px] border border-[#DDD6C5] bg-[#FAF7F0]">
            {staticTop}
          </div>

          {/* Bottom Half Page */}
          <div className="relative h-1/2 w-full overflow-hidden rounded-t-[2px] rounded-b-[9px] border border-t-0 border-[#DDD6C5] bg-[#FAF7F0]">
            {staticBottom}
          </div>

          {/* 3D Turning Page Leaf */}
          {flipState && fromContent && (
            <motion.div
              key={flipState.id}
              initial={{ rotateX: 0 }}
              animate={{
                rotateX: flipState.direction === "forward" ? 180 : -180,
              }}
              transition={{
                duration: 0.54,
                ease: [0.45, 0.05, 0.55, 0.95],
              }}
              style={{
                transformOrigin:
                  flipState.direction === "forward"
                    ? "center top"
                    : "center bottom",
              }}
              className={`passport-preserve-3d pointer-events-none absolute inset-x-0 z-10 h-1/2 ${
                flipState.direction === "forward" ? "top-1/2" : "top-0"
              }`}
            >
              {/* Front Face */}
              <div
                className={`passport-backface-hidden absolute inset-0 overflow-hidden border border-[#DDD6C5] bg-[#FAF7F0] ${
                  flipState.direction === "forward"
                    ? "rounded-t-[2px] rounded-b-[9px]"
                    : "rounded-t-[9px] rounded-b-[2px]"
                }`}
              >
                {flipState.direction === "forward"
                  ? fromContent.bottom
                  : fromContent.top}
              </div>

              {/* Back Face (Next Spread Half) */}
              <div
                style={{
                  transform:
                    flipState.direction === "forward"
                      ? "rotateX(180deg)"
                      : "rotateX(-180deg)",
                }}
                className={`passport-backface-hidden absolute inset-0 overflow-hidden border border-[#DDD6C5] bg-[#FAF7F0] ${
                  flipState.direction === "forward"
                    ? "rounded-t-[9px] rounded-b-[2px]"
                    : "rounded-t-[2px] rounded-b-[9px]"
                }`}
              >
                {flipState.direction === "forward"
                  ? targetContent.top
                  : targetContent.bottom}
              </div>
            </motion.div>
          )}

          {/* Center Spine Fold Crease Shadow */}
          <div
            aria-hidden="true"
            className="spine-crease-shadow pointer-events-none absolute top-1/2 right-0 left-0 z-20 h-[18px] -translate-y-1/2"
          />
        </div>
      </div>
    </motion.div>
  );
}
