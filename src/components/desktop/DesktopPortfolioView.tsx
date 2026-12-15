import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Code2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Smartphone,
} from "lucide-react";
import {
  ARCHWAY_HIGHLIGHTS,
  PASSPORT_STAMPS,
  SKILL_CATEGORIES,
  type PassportStamp,
} from "../../data/passportMapping";
import {
  education,
  experience,
  profile,
  skills,
} from "../../data/portfolio";
import { ArchwayHighlights } from "../artwork/ArchwayHighlights";
import { AstrolabeOutro } from "../artwork/AstrolabeOutro";
import { PassportCoverArt } from "../artwork/PassportCoverArt";
import { PassportStampSvg } from "../artwork/PassportStampSvg";
import { ChecklistSealIcon } from "../artwork/PortraitAndSeals";
import {
  DetailDrawer,
  type DetailModalPayload,
} from "../modals/DetailDrawer";
import {
  IdentityTopPage,
  SummaryBottomPage,
} from "../passport/PassportSpreads";

interface DesktopPortfolioViewProps {
  onSwitchToStory: () => void;
}

const DESKTOP_SECTIONS = [
  { id: "about", label: "Profile", keyHint: "1" },
  { id: "highlights", label: "Highlights", keyHint: "2" },
  { id: "skills", label: "Skills", keyHint: "3" },
  { id: "projects", label: "Stamps", keyHint: "4" },
  { id: "experience", label: "Track Record", keyHint: "5" },
  { id: "contact", label: "Contact", keyHint: "6" },
] as const;

type SectionId = (typeof DESKTOP_SECTIONS)[number]["id"];

export function DesktopPortfolioView({
  onSwitchToStory,
}: DesktopPortfolioViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const [activeSection, setActiveSection] = useState<SectionId>("about");
  const [heroPassportFace, setHeroPassportFace] = useState<"open" | "cover">(
    "open"
  );
  const [selectedHighlightRank, setSelectedHighlightRank] = useState(1);
  const [stampFilter, setStampFilter] = useState<
    "all" | "project" | "certification"
  >("all");
  const [detailModal, setDetailModal] = useState<DetailModalPayload | null>(
    null
  );

  const scrollToSection = useCallback((id: SectionId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  }, []);

  // Track active section by scroll position so tall sections (e.g. Stamps) are never skipped
  useEffect(() => {
    const updateActiveSection = () => {
      const elements = DESKTOP_SECTIONS.map((sec) => ({
        id: sec.id,
        el: document.getElementById(sec.id),
      })).filter(
        (item): item is { id: SectionId; el: HTMLElement } => item.el !== null
      );

      const first = elements[0];
      const last = elements[elements.length - 1];
      if (!first || !last) return;

      const scrollHeight = document.documentElement.scrollHeight;
      const atBottom =
        scrollHeight > window.innerHeight &&
        window.innerHeight + window.scrollY >= scrollHeight - 2;

      if (atBottom) {
        setActiveSection(last.id);
        return;
      }

      const triggerLine = Math.max(120, window.innerHeight * 0.25);
      let current: SectionId = first.id;

      for (const { id, el } of elements) {
        if (el.getBoundingClientRect().top <= triggerLine) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    let rafId = 0;
    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  // Keyboard shortcuts: 1-6 jump cleanly to sections when modal is closed
  useEffect(() => {
    if (detailModal) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      ) {
        return;
      }

      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < DESKTOP_SECTIONS.length) {
        const targetSec = DESKTOP_SECTIONS[idx];
        if (targetSec) {
          e.preventDefault();
          scrollToSection(targetSec.id);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [detailModal, scrollToSection]);

  const activeHighlight =
    ARCHWAY_HIGHLIGHTS.find((h) => h.rank === selectedHighlightRank) ??
    ARCHWAY_HIGHLIGHTS[0];

  const visibleStamps = PASSPORT_STAMPS.filter((stamp) =>
    stampFilter === "all" ? true : stamp.kind === stampFilter
  );

  const handleStampSelect = (stamp: PassportStamp) => {
    if (stamp.kind === "project" && stamp.project) {
      setDetailModal({ type: "project", project: stamp.project });
    } else if (stamp.kind === "certification" && stamp.certification) {
      setDetailModal({
        type: "certification",
        certification: stamp.certification,
      });
    }
  };

  const canObserveViewport = typeof IntersectionObserver !== "undefined";
  const revealProps =
    prefersReducedMotion || !canObserveViewport
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.12 },
          transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <div className="min-h-dvh bg-[#FBF9F2] text-[#161616]">
      {/* Scroll Progress Hairline */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="fixed top-0 right-0 left-0 z-50 h-[2.5px] origin-left bg-[#C8A44D]"
        />
      )}

      {/* Sticky Editorial Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-[#E5DFD2] bg-[#FBF9F2]/92 backdrop-blur-sm">
        <nav
          aria-label="Primary portfolio navigation"
          className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3"
        >
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            className="flex cursor-pointer items-center gap-2.5 text-left"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C8A44D]/60 bg-[#563824] text-[11px] font-bold tracking-wider text-[#FAF7F0]">
              AV
            </span>
            <span className="text-sm font-semibold tracking-tight text-[#161616]">
              {profile.name}
            </span>
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {DESKTOP_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <li key={sec.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-[#161616] text-white"
                        : "text-[#4A4A48] hover:bg-[#F3EDE0] hover:text-[#161616]"
                    }`}
                  >
                    <span>{sec.label}</span>
                    <kbd
                      className={`font-mono-tech text-[10px] ${
                        isActive ? "text-[#D8B75E]" : "text-[#8C867C]"
                      }`}
                    >
                      {sec.keyHint}
                    </kbd>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onSwitchToStory}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D8CFC0] bg-[#FAF7F0] px-3.5 py-1.5 text-xs font-medium text-[#4A463F] transition-colors hover:border-[#9B7827] hover:text-[#161616]"
            >
              <Smartphone className="h-3.5 w-3.5 text-[#9B7827]" strokeWidth={1.6} />
              Passport Story
            </button>
            <a
              href={profile.resumeFile}
              download
              className="inline-flex items-center gap-1.5 rounded-full bg-[#161616] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2F2F2D]"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
              Resume
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        {/* SECTION 1: Widescreen Asymmetric Passport Identity Hero */}
        <section
          id="about"
          className="grid scroll-mt-20 items-center gap-10 py-14 lg:grid-cols-12 lg:py-20"
        >
          <motion.div {...revealProps} className="space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <p className="text-[11px] font-bold tracking-[0.12em] text-[#9B7827] uppercase">
                PORTFOLIO 2026 · ON RECORD
              </p>
              <h1 className="text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-[#161616] sm:text-5xl">
                {profile.name}
              </h1>
              <p className="pt-1 text-base font-medium text-[#4A4A48] sm:text-lg">
                {profile.tagline}
              </p>
            </div>

            <p className="max-w-2xl text-[15px] leading-[1.68] text-[#3A3A38]">
              {profile.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#161616] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2F2F2D]"
              >
                Explore {PASSPORT_STAMPS.length} Stamps
                <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
              <a
                href={profile.resumeFile}
                download
                className="inline-flex items-center gap-2 rounded-full border border-[#D8CFC0] bg-[#FAF7F0] px-5 py-2.5 text-xs font-semibold text-[#161616] transition-colors hover:border-[#9B7827]"
              >
                <Download className="h-3.5 w-3.5 text-[#9B7827]" strokeWidth={1.75} />
                Download Resume PDF
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DFD2] bg-[#FAF7F0] px-3 py-1.5 text-xs font-medium text-[#4A463F] transition-colors hover:border-[#9B7827] hover:text-[#161616]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#9B7827]" strokeWidth={1.6} />
                LinkedIn
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DFD2] bg-[#FAF7F0] px-3 py-1.5 text-xs font-medium text-[#4A463F] transition-colors hover:border-[#9B7827] hover:text-[#161616]"
              >
                <Github className="h-3.5 w-3.5 text-[#9B7827]" strokeWidth={1.6} />
                GitHub
              </a>
              <a
                href={profile.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DFD2] bg-[#FAF7F0] px-3 py-1.5 text-xs font-medium text-[#4A463F] transition-colors hover:border-[#9B7827] hover:text-[#161616]"
              >
                <Code2 className="h-3.5 w-3.5 text-[#9B7827]" strokeWidth={1.6} />
                LeetCode
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Physical Passport Object */}
          <motion.div
            {...revealProps}
            className="flex flex-col items-center gap-3 lg:col-span-5"
          >
            {heroPassportFace === "open" ? (
              <div className="w-full max-w-[396px]">
                <div className="leather-bezel-frame relative aspect-[1/1.28] w-full rounded-[16px] p-[7px]">
                  <div className="relative flex h-full w-full flex-col">
                    <div className="h-1/2 w-full overflow-hidden rounded-t-[9px] rounded-b-[2px] border border-[#DDD6C5] bg-[#FAF7F0]">
                      <IdentityTopPage
                        onOpenBio={() => setDetailModal({ type: "bio" })}
                      />
                    </div>
                    <div className="h-1/2 w-full overflow-hidden rounded-t-[2px] rounded-b-[9px] border border-t-0 border-[#DDD6C5] bg-[#FAF7F0]">
                      <SummaryBottomPage onSelectStamp={handleStampSelect} />
                    </div>
                    <div
                      aria-hidden="true"
                      className="spine-crease-shadow pointer-events-none absolute top-1/2 right-0 left-0 z-20 h-[18px] -translate-y-1/2"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <PassportCoverArt
                isTilting={false}
                onOpen={() => setHeroPassportFace("open")}
              />
            )}

            <button
              type="button"
              onClick={() =>
                setHeroPassportFace((prev) =>
                  prev === "open" ? "cover" : "open"
                )
              }
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DFD8C9] bg-[#FAF7F0] px-3 py-1 text-[11px] font-medium text-[#5A564E] transition-colors hover:border-[#9B7827] hover:text-[#161616]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#9B7827]" strokeWidth={1.6} />
              {heroPassportFace === "open"
                ? "Inspect leather cover"
                : "Open passport pages"}
            </button>
          </motion.div>
        </section>

        {/* SECTION 2: Widescreen Flagship Archway + Live Inspector */}
        <section
          id="highlights"
          className="scroll-mt-20 border-t border-[#E5DFD2] py-16 lg:py-20"
        >
          <motion.div {...revealProps}>
            <SectionHeader
              eyebrow="HIGHLIGHTS"
              title="Five flagship builds on the record"
              subtitle="Select any pastel card on the portal archway to preview highlights and open the full case study."
            />

            <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="flex justify-center lg:col-span-6">
                <div className="h-[410px] w-full max-w-[390px]">
                  <ArchwayHighlights
                    selectedRank={selectedHighlightRank}
                    onSelectProject={(project) => {
                      const match = ARCHWAY_HIGHLIGHTS.find(
                        (h) => h.project.title === project.title
                      );
                      if (match) setSelectedHighlightRank(match.rank);
                    }}
                  />
                </div>
              </div>

              {/* Live Selected Flagship Dossier */}
              {activeHighlight && (
                <div className="rounded-[20px] border border-[#DDD6C5] bg-[#FAF7F0] p-6 lg:col-span-6 lg:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE4D7] pb-4">
                    <div className="flex flex-wrap gap-1.5">
                      {ARCHWAY_HIGHLIGHTS.map((item) => (
                        <button
                          key={item.rank}
                          type="button"
                          onClick={() => setSelectedHighlightRank(item.rank)}
                          className={`font-mono-tech cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium tabular-nums transition-colors ${
                            item.rank === activeHighlight.rank
                              ? "bg-[#161616] text-white"
                              : "border border-[#E5DFD2] bg-[#F3EDE0] text-[#4A463F] hover:border-[#9B7827]"
                          }`}
                        >
                          #{item.rank} {item.shortLabel}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#9B7827] uppercase">
                        FLAGSHIP #{activeHighlight.rank} · {activeHighlight.subLabel}
                      </p>
                      <h3 className="mt-1 text-xl leading-snug font-semibold text-[#161616]">
                        {activeHighlight.project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4A4A48]">
                        {activeHighlight.project.description}
                      </p>
                    </div>

                    <ul className="space-y-2">
                      {activeHighlight.project.highlights.map((bullet) => (
                        <li
                          key={bullet.slice(0, 36)}
                          className="flex gap-2 text-[13px] leading-relaxed text-[#2D2D2B]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8A44D]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {activeHighlight.project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-[#E5DFD2] bg-[#F3EDE0] px-2.5 py-1 text-xs font-medium text-[#3C3933]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 border-t border-[#EAE4D7] pt-4">
                      {activeHighlight.project.github && (
                        <a
                          href={activeHighlight.project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#161616] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2F2F2D]"
                        >
                          <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                          Source on GitHub
                        </a>
                      )}
                      {activeHighlight.project.demo && (
                        <a
                          href={activeHighlight.project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CFC0] bg-white px-4 py-2 text-xs font-medium text-[#161616] transition-colors hover:border-[#9B7827]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                          Live Demo
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setDetailModal({
                            type: "project",
                            project: activeHighlight.project,
                          })
                        }
                        className="ml-auto inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#9B7827] hover:text-[#161616]"
                      >
                        Open modal
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </section>

        {/* SECTION 3: Core Capabilities Ledger */}
        <section
          id="skills"
          className="scroll-mt-20 border-t border-[#E5DFD2] py-16 lg:py-20"
        >
          <motion.div {...revealProps}>
            <SectionHeader
              eyebrow="CAPABILITIES LEDGER"
              title="6 domains across AI, Data & Engineering"
              subtitle="Every language, framework, pipeline pattern, and tool preserved from the portfolio ledger."
            />

            <div className="mt-10 grid overflow-hidden rounded-[20px] border border-[#DDD6C5] bg-[#FAF7F0] md:grid-cols-2 lg:grid-cols-3">
              {SKILL_CATEGORIES.map((category, idx) => {
                const items = skills[category];
                return (
                  <div
                    key={category}
                    className={`flex flex-col justify-between p-6 ${
                      idx < SKILL_CATEGORIES.length - 1
                        ? "border-b border-[#EAE4D7]"
                        : ""
                    } md:border-r md:border-b md:border-[#EAE4D7]`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-3">
                        <h3 className="text-sm font-semibold text-[#161616]">
                          {category}
                        </h3>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono-tech text-[11px] text-[#7A746B] tabular-nums">
                            {items.length}
                          </span>
                          <ChecklistSealIcon active />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-[#E5DFD2] bg-[#FBF9F2] px-2.5 py-1 text-xs font-medium text-[#2D2D2B]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </section>

        {/* SECTION 4: Interactive 12-Stamp Grid */}
        <section
          id="projects"
          className="scroll-mt-20 border-t border-[#E5DFD2] py-16 lg:py-20"
        >
          <motion.div {...revealProps}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeader
                eyebrow="PASSPORT STAMPS"
                title={`${PASSPORT_STAMPS.length} of ${PASSPORT_STAMPS.length} stamped`}
                subtitle="10 shipped builds and 3 verified credentials. Select any stamp to inspect full technical details."
              />

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { key: "all", label: `All (${PASSPORT_STAMPS.length})` },
                    { key: "project", label: "Projects (10)" },
                    { key: "certification", label: "Certifications (3)" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setStampFilter(tab.key)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      stampFilter === tab.key
                        ? "bg-[#161616] text-white"
                        : "border border-[#DFD8C9] bg-[#FAF7F0] text-[#4A463F] hover:border-[#9B7827]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleStamps.map((stamp) => {
                const isProject = stamp.kind === "project" && stamp.project;
                return (
                  <article
                    key={stamp.id}
                    className="group flex flex-col justify-between rounded-[18px] border border-[#DDD6C5] bg-[#FAF7F0] p-5 transition-colors hover:border-[#9B7827]"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-dashed border-[#DFD8C9] pb-3">
                        <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#7A746B] uppercase tabular-nums">
                          STAMP {String(stamp.index).padStart(2, "0")} ·{" "}
                          {stamp.kind === "project" ? "PROJECT" : "CREDENTIAL"}
                        </span>

                        {isProject && stamp.project && (
                          <div className="flex gap-1.5">
                            {stamp.project.github && (
                              <a
                                href={stamp.project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${stamp.project.title} GitHub`}
                                className="rounded-md p-1 text-[#5A564E] transition-colors hover:bg-[#F3EDE0] hover:text-[#161616]"
                              >
                                <Github className="h-3.5 w-3.5" strokeWidth={1.6} />
                              </a>
                            )}
                            {stamp.project.demo && (
                              <a
                                href={stamp.project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${stamp.project.title} Live Demo`}
                                className="rounded-md p-1 text-[#5A564E] transition-colors hover:bg-[#F3EDE0] hover:text-[#161616]"
                              >
                                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
                              </a>
                            )}
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleStampSelect(stamp)}
                        className="mt-4 flex w-full cursor-pointer flex-col items-center text-center"
                      >
                        <div className="transition-transform duration-200 group-hover:-translate-y-0.5">
                          <PassportStampSvg stamp={stamp} size="grid" />
                        </div>

                        <h3 className="mt-3 text-sm leading-snug font-semibold text-[#161616] group-hover:text-[#9B7827]">
                          {isProject && stamp.project
                            ? stamp.project.title
                            : stamp.certification?.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5A564E]">
                          {isProject && stamp.project
                            ? stamp.project.description
                            : `${stamp.certification?.issuer ?? ""} · ${stamp.certification?.date ?? ""}`}
                        </p>
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#EAE4D7] pt-3">
                      {isProject && stamp.project ? (
                        <div className="flex flex-wrap gap-1">
                          {stamp.project.tech.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="rounded border border-[#E5DFD2] bg-[#F3EDE0] px-2 py-0.5 text-[10.5px] font-medium text-[#4A463F]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="font-mono-tech text-[10.5px] text-[#7A746B] tabular-nums">
                          {stamp.certification?.date}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => handleStampSelect(stamp)}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold text-[#9B7827] hover:text-[#161616]"
                      >
                        Details
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </motion.div>
        </section>

        {/* SECTION 5: Open-Book Horizontal Track Record Spread */}
        <section
          id="experience"
          className="scroll-mt-20 border-t border-[#E5DFD2] py-16 lg:py-20"
        >
          <motion.div {...revealProps}>
            <SectionHeader
              eyebrow="TRACK RECORD"
              title="Experience and academic record"
              subtitle="Presented side-by-side in an open leather passport ledger."
            />

            <div className="leather-bezel-frame relative mt-10 rounded-[20px] p-[8px]">
              <div className="relative grid overflow-hidden rounded-[12px] border border-[#DDD6C5] bg-[#FAF7F0] lg:grid-cols-2">
                {/* Left Page: Experience Endorsement */}
                <div className="border-b border-[#DDD6C5] p-6 sm:p-8 lg:border-r lg:border-b-0">
                  <div className="flex items-center gap-2 border-b border-dashed border-[#DFD8C9] pb-3">
                    <Briefcase className="h-4 w-4 text-[#9B7827]" strokeWidth={1.6} />
                    <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#9B7827] uppercase">
                      EXPERIENCE ENDORSEMENT
                    </span>
                  </div>

                  {experience.map((exp) => (
                    <div key={`${exp.company}-${exp.period}`} className="mt-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-semibold text-[#161616]">
                            {exp.role}
                          </h3>
                          <p className="text-sm font-medium text-[#5A564E]">
                            {exp.company} · {exp.location}
                          </p>
                        </div>
                        <span className="font-mono-tech rounded border border-[#DFD8C9] bg-[#F3EDE0] px-2.5 py-1 text-[11px] text-[#4A463F] tabular-nums">
                          {exp.period}
                        </span>
                      </div>

                      <ul className="mt-5 space-y-2.5">
                        {exp.highlights.map((h) => (
                          <li
                            key={h.slice(0, 40)}
                            className="flex gap-2.5 text-[13px] leading-relaxed text-[#2D2D2B]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8A44D]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#EAE4D7] pt-4">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-[#E5DFD2] bg-[#F3EDE0] px-2.5 py-1 text-xs font-medium text-[#3C3933]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right Page: Academic Record */}
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-2 border-b border-dashed border-[#DFD8C9] pb-3">
                    <GraduationCap
                      className="h-4 w-4 text-[#9B7827]"
                      strokeWidth={1.6}
                    />
                    <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#9B7827] uppercase">
                      ACADEMIC RECORD
                    </span>
                  </div>

                  <div className="mt-5 space-y-4">
                    {education.map((edu) => (
                      <div
                        key={`${edu.degree}-${edu.period}`}
                        className="rounded-xl border border-[#EAE4D7] bg-[#FBF9F2] p-4"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#161616]">
                            {edu.institution}
                          </h3>
                          <span className="font-mono-tech text-[11px] text-[#7A746B] tabular-nums">
                            {edu.period}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-medium text-[#4A4A48]">
                          {edu.degree}
                          {edu.details ? ` · ${edu.details}` : ""}
                        </p>

                        {edu.coursework.length > 0 && (
                          <div className="mt-3 border-t border-[#EAE4D7] pt-3">
                            <p className="font-mono-tech mb-2 text-[9.5px] tracking-[0.12em] text-[#7A746B] uppercase">
                              Relevant Coursework
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {edu.coursework.map((course) => (
                                <span
                                  key={course}
                                  className="rounded border border-[#E5DFD2] bg-[#F3EDE0] px-2 py-0.5 text-[11px] text-[#3C3933]"
                                >
                                  {course}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECTION 6: Light Astrolabe Contact & MRZ Footer */}
        <section
          id="contact"
          className="scroll-mt-20 border-t border-[#E5DFD2] pt-8 pb-10"
        >
          <motion.div {...revealProps}>
            <AstrolabeOutro
              variant="section"
              secondaryLabel="Switch to Passport Story"
              onSecondaryAction={onSwitchToStory}
            />
          </motion.div>

          <footer className="mt-8 border-t border-dashed border-[#DFD8C9] pt-5">
            <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
              <p className="text-xs text-[#5A564E]">
                &copy; {new Date().getFullYear()} {profile.name}
              </p>
              <p className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#8C867C] uppercase">
                P&lt;IND&lt;&lt;ADVAYA&lt;VERMA&lt;&lt;10PRJ&lt;03CRT&lt;01EXP&lt;&lt;VITAP&lt;2027
              </p>
            </div>
          </footer>
        </section>
      </main>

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

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-[11px] font-bold tracking-[0.12em] text-[#9B7827] uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-1.5 text-2xl leading-[1.15] font-semibold tracking-[-0.02em] text-[#161616] sm:text-3xl">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#4A4A48]">{subtitle}</p>
    </div>
  );
}
