import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import {
  PASSPORT_STAMPS,
  type PassportStamp,
} from "../../data/passportMapping";
import { PassportCoverArtwork } from "../artwork/PassportCoverArt";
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

export type PassportBookletKey = "cover" | OpenSpreadKey;

const SPREAD_ORDER: readonly OpenSpreadKey[] = [
  "identity",
  "stamps-1",
  "stamps-2",
  "stamps-3",
  "record",
  "summary",
];

const OPEN_DURATION_S = 0.78;
const CLOSE_DURATION_S = 0.65;
const TACTILE_EASE = [0.22, 1, 0.36, 1] as const;

interface PassportBookletProps {
  spreadKey: PassportBookletKey;
  callbacks: SpreadCallbacks;
  coverTransition?: "open" | "close" | null;
  rigActive?: boolean;
  onOpenCover?: () => void;
  onCoverTransitionComplete?: () => void;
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
            stamps={PASSPORT_STAMPS.slice(10, 13)}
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

const getCoverAngleDeg = (p: number) => {
  const t = Math.max(0, Math.min(1, p));
  return -180 * (1 - Math.pow(1 - t, 1.4));
};

export function PassportBooklet({
  spreadKey,
  callbacks,
  coverTransition = null,
  rigActive = false,
  onOpenCover,
  onCoverTransitionComplete,
}: PassportBookletProps) {
  const prefersReducedMotion = useReducedMotion();
  const [settledKey, setSettledKey] = useState<OpenSpreadKey>(
    spreadKey === "cover" ? "identity" : spreadKey
  );
  const [flipState, setFlipState] = useState<{
    from: OpenSpreadKey;
    to: OpenSpreadKey;
    direction: "forward" | "backward";
    id: number;
  } | null>(null);
  const flipCounterRef = useRef(0);
  const prevSpreadKeyRef = useRef<PassportBookletKey>(spreadKey);

  const showCoverRig =
    spreadKey === "cover" ||
    coverTransition !== null ||
    (spreadKey === "identity" && rigActive);
  const rigPreviouslyActiveRef = useRef(showCoverRig);

  const progress = useMotionValue(spreadKey === "cover" ? 0 : 1);
  const rigRotateZ = useTransform(progress, (p) => {
    const t = Math.max(0, Math.min(1, p));
    return 90 * Math.pow(t, 1.25);
  });
  const rigScale = useTransform(progress, (p) => {
    const t = Math.max(0, Math.min(1, p));
    return 1.18 * (1 - t) + t - 0.28 * Math.sin(Math.PI * t);
  });
  const coverRotateY = useTransform(progress, getCoverAngleDeg);
  const innerX = useTransform(progress, (p) => {
    const rad = (getCoverAngleDeg(p) * Math.PI) / 180;
    const pct = -12.5 * (1 + Math.cos(rad));
    return `${pct.toFixed(3)}%`;
  });
  const rightShadowOpacity = useTransform(progress, [0, 0.72, 1], [0.28, 0, 0]);
  const backShadowOpacity = useTransform(progress, [0.35, 0.9, 1], [0.22, 0, 0]);
  const spineOpacity = useTransform(progress, [0.45, 0.92, 1], [0, 1, 1]);

  const animRef = useRef<ReturnType<typeof animate> | null>(null);
  const onCompleteRef = useRef(onCoverTransitionComplete);
  useEffect(() => {
    onCompleteRef.current = onCoverTransitionComplete;
  }, [onCoverTransitionComplete]);

  useEffect(() => {
    const prevKey = prevSpreadKeyRef.current;
    prevSpreadKeyRef.current = spreadKey;

    if (spreadKey === "cover") {
      setFlipState(null);
      setSettledKey("identity");
      return;
    }

    if (prevKey === "cover" || (spreadKey === "identity" && rigActive)) {
      setFlipState(null);
      setSettledKey(spreadKey);
      return;
    }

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
  }, [spreadKey, settledKey, rigActive, prefersReducedMotion]);

  useEffect(() => {
    animRef.current?.stop();
    animRef.current = null;

    if (!showCoverRig) return;

    if (prefersReducedMotion || coverTransition === null) {
      progress.set(spreadKey === "cover" ? 0 : 1);
      return;
    }

    if (coverTransition === "open") {
      if (progress.get() > 0.95) {
        progress.set(0);
      }
      let rafId = 0;
      const startOpen = () => {
        animRef.current = animate(progress, 1, {
          duration: OPEN_DURATION_S,
          ease: TACTILE_EASE,
          onComplete: () => {
            animRef.current = null;
            onCompleteRef.current?.();
          },
        });
      };
      // Wait 1 frame from resting cover so inner pages paint/upload to GPU before 3D motion starts
      if (progress.get() < 0.05) {
        rafId = window.requestAnimationFrame(startOpen);
      } else {
        startOpen();
      }
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        animRef.current?.stop();
        animRef.current = null;
      };
    }

    if (!rigPreviouslyActiveRef.current) {
      progress.set(1);
    }
    animRef.current = animate(progress, 0, {
      duration: CLOSE_DURATION_S,
      ease: TACTILE_EASE,
      onComplete: () => {
        animRef.current = null;
        onCompleteRef.current?.();
      },
    });
    return () => {
      animRef.current?.stop();
      animRef.current = null;
    };
  }, [
    coverTransition,
    spreadKey,
    showCoverRig,
    prefersReducedMotion,
    progress,
  ]);

  useEffect(() => {
    rigPreviouslyActiveRef.current = showCoverRig;
  }, [showCoverRig]);

  if (showCoverRig) {
    const isClosedResting = spreadKey === "cover" && coverTransition === null;
    const isClosing = coverTransition === "close";
    const showInnerPages = spreadKey !== "cover" || isClosing;

    return (
      <div
        className={`passport-stage-3d relative mx-auto flex items-center justify-center rounded-[16px] transition-shadow duration-300 ${
          spreadKey === "identity" && coverTransition === null
            ? "shadow-[0_18px_40px_rgba(42,24,10,0.16)]"
            : ""
        }`}
        style={{ width: "var(--passport-w)", height: "var(--passport-h)" }}
      >
        <motion.div
          animate={{ rotateZ: 0, y: 0, scale: 1 }}
          whileHover={
            isClosedResting && !prefersReducedMotion
              ? { rotateZ: -2, y: -3 }
              : undefined
          }
          whileTap={
            isClosedResting && !prefersReducedMotion
              ? { scale: 0.985 }
              : undefined
          }
          transition={{ duration: 0.22, ease: TACTILE_EASE }}
          className="passport-preserve-3d flex items-center justify-center"
        >
          {/* Outer Rig (H × W) rotates +90deg CW to become W × H open booklet */}
          <motion.div
            style={{
              width: "var(--passport-h)",
              height: "var(--passport-w)",
              rotateZ: rigRotateZ,
              scale: rigScale,
              willChange: "transform",
            }}
            className="passport-preserve-3d relative shrink-0"
          >
            {/* Inner Rig translates along book X-axis so closed cover and open spread stay centered */}
            <motion.div
              style={{ x: innerX, willChange: "transform" }}
              className="passport-preserve-3d relative h-full w-full"
            >
              {/* Right Base: Stationary bottom half (CapabilitiesBottomPage) */}
              <div
                aria-hidden={!showInnerPages}
                style={{
                  opacity: isClosedResting ? 0 : 1,
                  pointerEvents:
                    spreadKey === "identity" && !isClosing ? "auto" : "none",
                }}
                className="leather-bezel-half-bottom absolute top-0 left-1/2 h-full w-1/2 rounded-r-[16px] rounded-l-none p-[7px] pl-0"
              >
                <div
                  style={{ contain: "layout paint" }}
                  className="relative h-full w-full overflow-hidden rounded-r-[9px] rounded-l-[2px] border border-l-0 border-[#DDD6C5] bg-[#FAF7F0]"
                >
                  {showInnerPages && (
                    <div
                      style={{
                        width: "calc(var(--passport-w) - 14px)",
                        height: "calc(var(--passport-h) / 2 - 7px)",
                        transform: "translate(-50%, -50%) rotate(-90deg)",
                      }}
                      className="absolute top-1/2 left-1/2 overflow-hidden"
                    >
                      <CapabilitiesBottomPage
                        onSelectSkillCategory={callbacks.onSelectSkillCategory}
                      />
                    </div>
                  )}

                  <motion.div
                    aria-hidden="true"
                    style={{ opacity: rightShadowOpacity, willChange: "opacity" }}
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2A180A]/55 via-[#2A180A]/20 to-transparent"
                  />
                </div>
              </div>

              {/* Cover Leaf: hinged at left spine (0deg closed -> -180deg open left) */}
              <motion.div
                style={{
                  transformOrigin: "left center",
                  rotateY: coverRotateY,
                  willChange: "transform",
                }}
                className="passport-preserve-3d absolute top-0 left-1/2 z-20 h-full w-1/2"
              >
                {/* Front Face: Closed Leather Cover */}
                <div
                  aria-hidden={spreadKey !== "cover"}
                  style={{
                    transform: "translateZ(1.5px)",
                    pointerEvents: isClosedResting ? "auto" : "none",
                    contain: "layout paint",
                    willChange: "transform",
                  }}
                  className={`passport-backface-hidden absolute inset-0 overflow-hidden rounded-[2px_16px_16px_2px] ${
                  isClosedResting
                    ? "leather-cover-surface"
                    : "leather-cover-surface-3d"
                }`}
                >
                  {isClosedResting ? (
                    <button
                      type="button"
                      onClick={onOpenCover}
                      aria-label="Open Advaya Verma Portfolio Passport"
                      className="group relative h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A44D]"
                    >
                      <PassportCoverArtwork
                        showPrompt
                        svgPreserveAspectRatio="xMidYMid slice"
                      />
                    </button>
                  ) : (
                    <div className="relative h-full w-full">
                      <PassportCoverArtwork
                        showPrompt={false}
                        svgPreserveAspectRatio="xMidYMid slice"
                      />
                    </div>
                  )}
                </div>

                {/* Back Face: Inside Front Cover -> Top Half (IdentityTopPage) */}
                <div
                  aria-hidden={!showInnerPages}
                  style={{
                    transform: "rotateY(180deg) translateZ(0.5px)",
                    pointerEvents:
                      spreadKey === "identity" && !isClosing ? "auto" : "none",
                    willChange: "transform",
                  }}
                  className="passport-backface-hidden leather-bezel-half-top absolute inset-0 rounded-l-[16px] rounded-r-none p-[7px] pr-0"
                >
                  <div
                    style={{ contain: "layout paint" }}
                    className="relative h-full w-full overflow-hidden rounded-l-[9px] rounded-r-[2px] border border-[#DDD6C5] bg-[#FAF7F0]"
                  >
                    {showInnerPages && (
                      <div
                        style={{
                          width: "calc(var(--passport-w) - 14px)",
                          height: "calc(var(--passport-h) / 2 - 7px)",
                          transform: "translate(-50%, -50%) rotate(-90deg)",
                        }}
                        className="absolute top-1/2 left-1/2 overflow-hidden"
                      >
                        <IdentityTopPage onOpenBio={callbacks.onOpenBio} />
                      </div>
                    )}

                    <motion.div
                      aria-hidden="true"
                      style={{ opacity: backShadowOpacity, willChange: "opacity" }}
                      className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#2A180A]/45 via-transparent to-transparent"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Center Spine Fold Shadow (vertical along spine, rotates +90deg CW to horizontal) */}
              <motion.div
                aria-hidden="true"
                style={{ opacity: spineOpacity, willChange: "opacity" }}
                className="spine-crease-shadow-vertical pointer-events-none absolute inset-y-0 left-1/2 z-30 w-[18px] -translate-x-1/2"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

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
      className="passport-stage-3d mx-auto w-[min(396px,92vw,49dvh)]"
    >
      {/* Espresso Leather Outer Bezel */}
      <div className="leather-bezel-frame relative aspect-[1/1.28] w-full rounded-[16px] p-[7px]">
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
