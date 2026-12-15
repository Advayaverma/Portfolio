import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Share2,
  X,
} from "lucide-react";
import {
  STORY_CHAPTERS,
  type StoryChapter,
} from "./data/passportMapping";
import { profile } from "./data/portfolio";
import { ArchwayHighlights } from "./components/artwork/ArchwayHighlights";
import { AstrolabeOutro } from "./components/artwork/AstrolabeOutro";
import { PassportCoverArt } from "./components/artwork/PassportCoverArt";
import { ArchiveHubView } from "./components/archive/ArchiveHubView";
import {
  DetailDrawer,
  type DetailModalPayload,
} from "./components/modals/DetailDrawer";
import {
  PassportBooklet,
  type OpenSpreadKey,
} from "./components/passport/PassportBooklet";

function isOpenSpreadKey(id: StoryChapter["id"]): id is OpenSpreadKey {
  return (
    id === "identity" ||
    id === "stamps-1" ||
    id === "stamps-2" ||
    id === "stamps-3" ||
    id === "record" ||
    id === "summary"
  );
}

export function App() {
  const prefersReducedMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState<"story" | "archive">("story");
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isCoverTilting, setIsCoverTilting] = useState(false);
  const [ctaReady, setCtaReady] = useState(false);
  const [shareFeedback, setShareFeedback] = useState(false);
  const [detailModal, setDetailModal] = useState<DetailModalPayload | null>(null);
  const coverTimerRef = useRef<number | null>(null);

  const chapter = STORY_CHAPTERS[chapterIndex] ?? STORY_CHAPTERS[0];
  const isDark = chapter?.theme === "dark";

  // Delayed entrance of bottom CTA pill matching reference video pacing (~900ms)
  useEffect(() => {
    if (prefersReducedMotion) {
      setCtaReady(true);
      return;
    }
    setCtaReady(false);
    const t = window.setTimeout(() => setCtaReady(true), 650);
    return () => window.clearTimeout(t);
  }, [chapterIndex, prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (coverTimerRef.current !== null) {
        window.clearTimeout(coverTimerRef.current);
      }
    };
  }, []);

  const handleOpenCover = useCallback(() => {
    if (isCoverTilting) return;
    if (prefersReducedMotion) {
      setChapterIndex(1);
      return;
    }
    setIsCoverTilting(true);
    coverTimerRef.current = window.setTimeout(() => {
      setIsCoverTilting(false);
      setChapterIndex(1);
    }, 460);
  }, [isCoverTilting, prefersReducedMotion]);

  const goNext = useCallback(() => {
    if (chapterIndex === 0) {
      handleOpenCover();
      return;
    }
    setChapterIndex((prev) =>
      Math.min(STORY_CHAPTERS.length - 1, prev + 1)
    );
  }, [chapterIndex, handleOpenCover]);

  const goPrev = useCallback(() => {
    setChapterIndex((prev) => Math.max(0, prev - 1));
  }, []);

  // Keyboard navigation in story mode when no modal is open
  useEffect(() => {
    if (viewMode !== "story" || detailModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [viewMode, detailModal, goNext, goPrev]);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profile.name} — Portfolio Passport`,
          text: profile.tagline,
          url: shareUrl,
        });
        return;
      } catch {
        // User dismissed or share unavailable; fall back to clipboard copy.
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareFeedback(true);
      window.setTimeout(() => setShareFeedback(false), 1800);
    } catch {
      // Clipboard blocked in restricted browser contexts.
    }
  };

  if (viewMode === "archive") {
    return (
      <ArchiveHubView
        onOpenPassport={() => {
          setChapterIndex(0);
          setViewMode("story");
        }}
      />
    );
  }

  if (!chapter) return null;

  const spreadCallbacks = {
    onSelectProject: (project: NonNullable<Extract<DetailModalPayload, { type: "project" }>["project"]>) =>
      setDetailModal({ type: "project", project }),
    onSelectCertification: (
      certification: NonNullable<
        Extract<DetailModalPayload, { type: "certification" }>["certification"]
      >
    ) => setDetailModal({ type: "certification", certification }),
    onSelectSkillCategory: (category: Extract<DetailModalPayload, { type: "skills" }>["category"]) =>
      setDetailModal({ type: "skills", category }),
    onOpenBio: () => setDetailModal({ type: "bio" }),
    onOpenExperience: (
      exp: NonNullable<Extract<DetailModalPayload, { type: "experience" }>["experience"]>
    ) => setDetailModal({ type: "experience", experience: exp }),
    onOpenEducation: () => setDetailModal({ type: "education" }),
  };

  return (
    <div
      className={`relative flex min-h-dvh w-full items-center justify-center transition-colors duration-300 ${
        isDark
          ? "bg-[#0A0A0A] text-[#F5F3EE]"
          : "bg-[#F2EFE6] text-[#161616]"
      } sm:px-6 sm:py-5`}
    >
      {/* Desktop Left Navigation Control */}
      <button
        type="button"
        onClick={goPrev}
        disabled={chapterIndex === 0}
        aria-label="Previous story chapter"
        className={`hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors disabled:cursor-default disabled:opacity-25 sm:mr-4 sm:flex ${
          isDark
            ? "border-white/12 bg-[#1A1A1A] text-[#F5F3EE] hover:border-[#C8A44D]"
            : "border-[#DED7C7] bg-[#FAF7F0] text-[#161616] hover:border-[#9B7827]"
        }`}
      >
        <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
      </button>

      {/* Story Stage Frame (Mobile 9:19.5 proportions on desktop, full-bleed on mobile) */}
      <main
        className={`relative flex h-dvh w-full flex-col overflow-hidden transition-colors duration-300 sm:h-[min(850px,92dvh)] sm:w-[min(436px,92vw)] sm:rounded-[28px] sm:border ${
          isDark
            ? "bg-[#111111] sm:border-white/12 sm:shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
            : "bg-[#FBF9F2] sm:border-[#E2DBC9] sm:shadow-[0_24px_60px_rgba(45,32,16,0.12)]"
        }`}
      >
        {/* Top Segmented Progress Bar + Chrome */}
        <header className="shrink-0 px-4 pt-3 sm:px-5 sm:pt-4">
          <div
            className="flex gap-1"
            role="tablist"
            aria-label="Portfolio story progress"
          >
            {STORY_CHAPTERS.map((item, idx) => {
              const isCompletedOrCurrent = idx <= chapterIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === chapterIndex}
                  aria-label={`Go to ${item.eyebrow}: ${item.headlineLine1} ${item.headlineLine2}`}
                  onClick={() => setChapterIndex(idx)}
                  className="group flex h-4 flex-1 cursor-pointer items-center"
                >
                  <span
                    className={`block h-[2.5px] w-full rounded-full transition-colors ${
                      isCompletedOrCurrent
                        ? isDark
                          ? "bg-white"
                          : "bg-[#161616]"
                        : isDark
                          ? "bg-white/22 group-hover:bg-white/40"
                          : "bg-[#161616]/14 group-hover:bg-[#161616]/30"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Brand Monogram Left & Archive / Close Control Right */}
          <div className="mt-2.5 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setChapterIndex(0)}
              aria-label="Return to passport cover"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#C8A44D]/55 bg-[#563824] text-[10px] font-bold tracking-wider text-[#FAF7F0]"
            >
              AV
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setViewMode("archive")}
                className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  isDark
                    ? "border-white/15 bg-[#1D1D1D] text-[#E5E3DD] hover:border-[#C8A44D]/60"
                    : "border-[#DFD8C9] bg-[#F3EDE0] text-[#4A463F] hover:border-[#9B7827] hover:text-[#161616]"
                }`}
              >
                All sections
              </button>
              <button
                type="button"
                onClick={() => setViewMode("archive")}
                aria-label="Close story to archive view"
                className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors ${
                  isDark
                    ? "text-white/80 hover:bg-white/10"
                    : "text-[#161616]/80 hover:bg-black/5"
                }`}
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </header>

        {/* Editorial Headline Block (Omitted in Dark Outro since centered over dial) */}
        {chapter.id !== "outro" && (
          <section className="shrink-0 px-6 pt-3.5 pb-2">
            <p className="text-[11px] font-bold tracking-[0.1em] text-[#C8A44D] uppercase">
              {chapter.eyebrow}
            </p>
            <h1 className="mt-1 text-[28px] leading-[1.12] font-semibold tracking-[-0.025em] text-[#161616] sm:text-[32px]">
              {chapter.headlineLine1}
              <br />
              {chapter.headlineLine2}
            </h1>
            {chapter.subtitle && (
              <p className="mt-2 text-[14px] leading-[1.4] text-[#4A4A48]">
                {chapter.subtitle}
              </p>
            )}
          </section>
        )}

        {/* Main Artifact Stage */}
        <section className="relative flex min-h-0 flex-1 flex-col items-center justify-center px-4 pb-2">
          {chapter.id === "cover" && (
            <motion.div
              key="stage-cover"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="flex w-full items-center justify-center"
            >
              <PassportCoverArt
                isTilting={isCoverTilting}
                onOpen={handleOpenCover}
              />
            </motion.div>
          )}

          {chapter.id === "archway" && (
            <motion.div
              key="stage-archway"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="flex h-full w-full items-end justify-center"
            >
              <ArchwayHighlights
                onSelectProject={(project) =>
                  setDetailModal({ type: "project", project })
                }
              />
            </motion.div>
          )}

          {isOpenSpreadKey(chapter.id) && (
            <motion.div
              key="stage-booklet"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="flex w-full items-center justify-center"
            >
              <PassportBooklet
                spreadKey={chapter.id}
                callbacks={spreadCallbacks}
              />
            </motion.div>
          )}

          {chapter.id === "outro" && (
            <motion.div
              key="stage-outro"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="flex h-full w-full flex-col"
            >
              <AstrolabeOutro onOpenArchive={() => setViewMode("archive")} />
            </motion.div>
          )}
        </section>

        {/* Bottom Floating Pill Footer */}
        <footer className="flex shrink-0 items-center justify-between px-5 pt-1 pb-5 sm:pb-6">
          {/* Mobile Prev Button */}
          <button
            type="button"
            onClick={goPrev}
            disabled={chapterIndex === 0}
            aria-label="Previous chapter"
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors disabled:pointer-events-none disabled:opacity-0 sm:invisible ${
              isDark
                ? "border-white/15 bg-[#1D1D1D] text-white"
                : "border-[#DFD8C9] bg-[#FAF7F0] text-[#161616]"
            }`}
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
          </button>

          {/* Center Floating Pill (Delayed entrance) */}
          <div
            className={`flex items-center gap-2 transition-[opacity,transform] duration-300 ${
              ctaReady
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-2 opacity-0"
            }`}
          >
            {chapter.id === "outro" ? (
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#242424] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#323232]"
              >
                {shareFeedback ? "Link copied" : "Share"}
                <Share2 className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            ) : chapterIndex === 0 ? (
              <button
                type="button"
                onClick={handleOpenCover}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#161616] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#2B2B2B]"
              >
                Open Passport
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share portfolio"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DFD8C9] bg-[#FAF7F0] px-3.5 py-2.5 text-xs font-medium text-[#161616] transition-colors hover:border-[#9B7827]"
                >
                  {shareFeedback ? "Copied" : "Share"}
                  <Share2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#161616] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#2B2B2B]"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </>
            )}
          </div>

          {/* Mobile Next / Replay Button */}
          {chapterIndex < STORY_CHAPTERS.length - 1 ? (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next chapter"
              className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors sm:invisible ${
                isDark
                  ? "border-white/15 bg-[#1D1D1D] text-white"
                  : "border-[#DFD8C9] bg-[#FAF7F0] text-[#161616]"
              }`}
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setChapterIndex(0)}
              aria-label="Replay passport story"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#1D1D1D] text-[#D9B664] sm:invisible"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.75} />
            </button>
          )}
        </footer>
      </main>

      {/* Desktop Right Navigation Control */}
      <button
        type="button"
        onClick={goNext}
        disabled={chapterIndex >= STORY_CHAPTERS.length - 1}
        aria-label="Next story chapter"
        className={`hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors disabled:cursor-default disabled:opacity-25 sm:ml-4 sm:flex ${
          isDark
            ? "border-white/12 bg-[#1A1A1A] text-[#F5F3EE] hover:border-[#C8A44D]"
            : "border-[#DED7C7] bg-[#FAF7F0] text-[#161616] hover:border-[#9B7827]"
        }`}
      >
        <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
      </button>

      {/* Detail Inspection Modal */}
      <DetailDrawer
        payload={detailModal}
        onClose={() => setDetailModal(null)}
        onChangeSkillCategory={(category) =>
          setDetailModal({ type: "skills", category })
        }
      />
    </div>
  );
}

export default App;
