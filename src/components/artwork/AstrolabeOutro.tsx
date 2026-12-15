import { useState } from "react";
import { Check, Copy, Download, Github, Linkedin, Mail, Phone, Code2 } from "lucide-react";
import { profile } from "../../data/portfolio";

interface AstrolabeOutroProps {
  onOpenArchive: () => void;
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

export function AstrolabeOutro({ onOpenArchive }: AstrolabeOutroProps) {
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

  return (
    <div className="relative flex flex-1 flex-col items-center justify-between py-2 text-center">
      {/* Concentric Gold Astrolabe Dial + Focal Headline */}
      <div className="relative my-auto flex w-full max-w-[340px] flex-col items-center justify-center py-6">
        <svg
          viewBox="0 0 280 280"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 opacity-90 sm:h-[288px] sm:w-[288px]"
          aria-hidden="true"
        >
          <circle
            cx="140"
            cy="140"
            r="128"
            fill="none"
            stroke="rgba(210, 175, 95, 0.16)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <circle
            cx="140"
            cy="140"
            r="102"
            fill="none"
            stroke="rgba(210, 175, 95, 0.22)"
            strokeWidth="1"
          />
          <circle
            cx="140"
            cy="140"
            r="76"
            fill="none"
            stroke="rgba(210, 175, 95, 0.16)"
            strokeWidth="0.9"
            strokeDasharray="2 4"
          />
          <circle
            cx="140"
            cy="140"
            r="48"
            fill="none"
            stroke="rgba(210, 175, 95, 0.12)"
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
                  ? "rgba(217, 182, 100, 0.42)"
                  : "rgba(210, 175, 95, 0.2)"
              }
              strokeWidth={tick.isMajor ? "1.1" : "0.75"}
            />
          ))}
        </svg>

        <div className="relative z-10 space-y-2.5 px-4">
          <h2 className="text-[26px] leading-[1.15] font-semibold tracking-[-0.02em] text-[#D9B664] sm:text-[30px]">
            Open to engineering
            <br />
            and ML roles
          </h2>
          <p className="mx-auto max-w-[260px] text-[13.5px] leading-[1.45] text-[#B5B3AE]">
            Let&apos;s connect about software engineering, data pipelines, or AI
            collaborations.
          </p>
        </div>
      </div>

      {/* Contact Links & Resume Actions */}
      <div className="relative z-10 w-full max-w-[340px] space-y-2.5 px-2">
        <div className="flex items-center gap-1.5">
          <a
            href={`mailto:${profile.email}`}
            className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl border border-white/12 bg-[#1A1A1A] px-3 py-2.5 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#C8A44D]/60 hover:text-[#D9B664]"
          >
            <Mail className="h-4 w-4 shrink-0 text-[#C8A44D]" strokeWidth={1.5} />
            <span className="truncate">{profile.email}</span>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="flex h-[38px] w-[38px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/12 bg-[#1A1A1A] text-[#B5B3AE] transition-colors hover:border-[#C8A44D]/60 hover:text-[#D9B664]"
          >
            {copiedEmail ? (
              <Check className="h-4 w-4 text-[#D9B664]" strokeWidth={1.75} />
            ) : (
              <Copy className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>

        <div className="flex items-center justify-between gap-2">
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="font-mono-tech flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-[#1A1A1A] px-3 py-2 text-[11.5px] text-[#E5E3DD] tabular-nums transition-colors hover:border-[#C8A44D]/60 hover:text-[#D9B664]"
          >
            <Phone className="h-3.5 w-3.5 text-[#C8A44D]" strokeWidth={1.5} />
            {profile.phone}
          </a>

          <div className="flex gap-1.5">
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-[34px] w-[34px] items-center justify-center rounded-xl border border-white/12 bg-[#1A1A1A] text-[#B5B3AE] transition-colors hover:border-[#C8A44D]/60 hover:text-[#D9B664]"
            >
              <Linkedin className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-[34px] w-[34px] items-center justify-center rounded-xl border border-white/12 bg-[#1A1A1A] text-[#B5B3AE] transition-colors hover:border-[#C8A44D]/60 hover:text-[#D9B664]"
            >
              <Github className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a
              href={profile.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="flex h-[34px] w-[34px] items-center justify-center rounded-xl border border-white/12 bg-[#1A1A1A] text-[#B5B3AE] transition-colors hover:border-[#C8A44D]/60 hover:text-[#D9B664]"
            >
              <Code2 className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 pt-1">
          <a
            href={profile.resumeFile}
            download
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F3EE] px-4 py-2 text-xs font-semibold text-[#161616] transition-colors hover:bg-[#D9B664]"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
            Download Resume
          </a>
          <button
            type="button"
            onClick={onOpenArchive}
            className="cursor-pointer rounded-full border border-white/15 bg-[#1E1E1E] px-4 py-2 text-xs font-medium text-[#E5E3DD] transition-colors hover:border-[#C8A44D]/60 hover:text-[#D9B664]"
          >
            View full archive
          </button>
        </div>
      </div>

      <p className="font-mono-tech mt-3 text-[9.5px] tracking-[0.16em] text-[#8E8C88] uppercase">
        ADVAYA VERMA · VIT-AP · 2026
      </p>
    </div>
  );
}
