import { useState } from "react";
import {
  Check,
  Code2,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { profile } from "../../data/portfolio";

interface AstrolabeOutroProps {
  onSecondaryAction?: () => void;
  secondaryLabel?: string;
  variant?: "story" | "section";
}

const DIAL_TICKS = Array.from({ length: 48 }, (_, i) => {
  const angle = (i / 48) * Math.PI * 2;
  const isMajor = i % 4 === 0;
  const rInner = isMajor ? 106 : 112;
  const rOuter = 120;
  return {
    x1: 140 + Math.cos(angle) * rInner,
    y1: 140 + Math.sin(angle) * rInner,
    x2: 140 + Math.cos(angle) * rOuter,
    y2: 140 + Math.sin(angle) * rOuter,
    isMajor,
  };
});

export function AstrolabeOutro({
  onSecondaryAction,
  secondaryLabel = "View full archive",
  variant = "story",
}: AstrolabeOutroProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts; mailto link remains active.
    }
  };

  const isSection = variant === "section";

  return (
    <div
      className={`relative flex flex-col items-center justify-between text-center ${
        isSection ? "py-10 sm:py-14" : "flex-1 py-2"
      }`}
    >
      {/* Concentric Warm Gold Astrolabe Dial + Focal Headline (Light Paper Style) */}
      <div
        className={`relative my-auto flex w-full flex-col items-center justify-center ${
          isSection ? "max-w-[520px] py-10 sm:py-12" : "max-w-[340px] py-6"
        }`}
      >
        <svg
          viewBox="0 0 280 280"
          className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${
            isSection
              ? "h-[300px] w-[300px] sm:h-[340px] sm:w-[340px]"
              : "h-[260px] w-[260px] sm:h-[288px] sm:w-[288px]"
          }`}
          aria-hidden="true"
        >
          <circle
            cx="140"
            cy="140"
            r="128"
            fill="none"
            stroke="rgba(180, 140, 56, 0.24)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <circle
            cx="140"
            cy="140"
            r="102"
            fill="none"
            stroke="rgba(180, 140, 56, 0.30)"
            strokeWidth="1.1"
          />
          <circle
            cx="140"
            cy="140"
            r="76"
            fill="none"
            stroke="rgba(180, 140, 56, 0.22)"
            strokeWidth="0.9"
            strokeDasharray="2 4"
          />
          <circle
            cx="140"
            cy="140"
            r="48"
            fill="none"
            stroke="rgba(180, 140, 56, 0.16)"
            strokeWidth="0.8"
          />
          {DIAL_TICKS.map((tick, idx) => (
            <line
              key={idx}
              x1={tick.x1.toFixed(1)}
              y1={tick.y1.toFixed(1)}
              x2={tick.x2.toFixed(1)}
              y2={tick.y2.toFixed(1)}
              stroke={
                tick.isMajor
                  ? "rgba(155, 120, 39, 0.45)"
                  : "rgba(180, 140, 56, 0.22)"
              }
              strokeWidth={tick.isMajor ? "1.1" : "0.75"}
            />
          ))}
        </svg>

        <div className="relative z-10 space-y-2.5 px-4">
          <p className="text-[11px] font-bold tracking-[0.12em] text-[#9B7827] uppercase">
            NEXT CHAPTER
          </p>
          <h2
            className={`leading-[1.12] font-semibold tracking-[-0.02em] text-[#161616] ${
              isSection
                ? "text-[30px] sm:text-[38px]"
                : "text-[26px] sm:text-[30px]"
            }`}
          >
            Open to engineering
            <br />
            <span className="text-[#8E6A1E]">and ML roles</span>
          </h2>
          <p
            className={`mx-auto leading-[1.45] text-[#4A4A48] ${
              isSection
                ? "max-w-[380px] text-sm sm:text-[15px]"
                : "max-w-[260px] text-[13.5px]"
            }`}
          >
            Let&apos;s connect about software engineering, data pipelines, or AI
            collaborations.
          </p>
        </div>
      </div>

      {/* Light Archival Contact Links & Resume Actions */}
      <div
        className={`relative z-10 w-full space-y-2.5 px-2 ${
          isSection ? "mt-2 max-w-[460px]" : "max-w-[340px]"
        }`}
      >
        <div className="flex items-center gap-1.5">
          <a
            href={`mailto:${profile.email}`}
            className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl border border-[#DFD8C9] bg-[#FAF7F0] px-3 py-2.5 text-xs font-medium text-[#161616] transition-colors hover:border-[#9B7827]"
          >
            <Mail className="h-4 w-4 shrink-0 text-[#9B7827]" strokeWidth={1.5} />
            <span className="truncate">{profile.email}</span>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="flex h-[38px] w-[38px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#DFD8C9] bg-[#FAF7F0] text-[#4A463F] transition-colors hover:border-[#9B7827] hover:text-[#161616]"
          >
            {copiedEmail ? (
              <Check className="h-4 w-4 text-[#9B7827]" strokeWidth={1.75} />
            ) : (
              <Copy className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>

        <div className="flex items-center justify-between gap-2">
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="font-mono-tech flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#DFD8C9] bg-[#FAF7F0] px-3 py-2 text-[11.5px] text-[#161616] tabular-nums transition-colors hover:border-[#9B7827]"
          >
            <Phone className="h-3.5 w-3.5 text-[#9B7827]" strokeWidth={1.5} />
            {profile.phone}
          </a>

          <div className="flex gap-1.5">
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-[34px] w-[34px] items-center justify-center rounded-xl border border-[#DFD8C9] bg-[#FAF7F0] text-[#4A463F] transition-colors hover:border-[#9B7827] hover:text-[#161616]"
            >
              <Linkedin className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-[34px] w-[34px] items-center justify-center rounded-xl border border-[#DFD8C9] bg-[#FAF7F0] text-[#4A463F] transition-colors hover:border-[#9B7827] hover:text-[#161616]"
            >
              <Github className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a
              href={profile.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="flex h-[34px] w-[34px] items-center justify-center rounded-xl border border-[#DFD8C9] bg-[#FAF7F0] text-[#4A463F] transition-colors hover:border-[#9B7827] hover:text-[#161616]"
            >
              <Code2 className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <a
            href={profile.resumeFile}
            download
            className="inline-flex items-center gap-1.5 rounded-full bg-[#161616] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2F2F2D]"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
            Download Resume
          </a>
          {onSecondaryAction && (
            <button
              type="button"
              onClick={onSecondaryAction}
              className="cursor-pointer rounded-full border border-[#D8CFC0] bg-[#F3EDE0] px-4 py-2 text-xs font-medium text-[#161616] transition-colors hover:border-[#9B7827]"
            >
              {secondaryLabel}
            </button>
          )}
        </div>
      </div>

      {!isSection && (
        <p className="font-mono-tech mt-3 text-[9.5px] tracking-[0.16em] text-[#7A746B] uppercase">
          ADVAYA VERMA · VIT-AP · 2026
        </p>
      )}
    </div>
  );
}
