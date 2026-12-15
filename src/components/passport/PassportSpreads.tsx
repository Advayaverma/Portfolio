import {
  PASSPORT_IDENTITY_META,
  PASSPORT_STAMPS,
  SKILL_CATEGORIES,
  type CertificationItem,
  type ExperienceItem,
  type PassportStamp,
  type ProjectItem,
  type SkillCategory,
} from "../../data/passportMapping";
import {
  education,
  experience,
  profile,
  skills,
} from "../../data/portfolio";
import { PassportStampSvg } from "../artwork/PassportStampSvg";
import {
  ChecklistSealIcon,
  EngravedPortraitSvg,
  VerificationInkStamp,
} from "../artwork/PortraitAndSeals";

export interface SpreadCallbacks {
  onSelectProject: (project: ProjectItem) => void;
  onSelectCertification: (cert: CertificationItem) => void;
  onSelectSkillCategory: (category: SkillCategory) => void;
  onOpenBio: () => void;
  onOpenExperience: (exp: ExperienceItem) => void;
  onOpenEducation: () => void;
}

export function IdentityTopPage({
  onOpenBio,
}: {
  onOpenBio?: () => void;
}) {
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden px-3.5 py-2.5 sm:px-4 sm:py-3">
      {/* Faint guilloche / topographic contour security lines */}
      <svg
        viewBox="0 0 320 200"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-10 45 Q 80 15 160 45 T 330 45"
          fill="none"
          stroke="#B8A98B"
          strokeWidth="0.7"
        />
        <path
          d="M-10 75 Q 90 45 170 75 T 330 75"
          fill="none"
          stroke="#B8A98B"
          strokeWidth="0.7"
        />
        <path
          d="M-10 105 Q 85 75 165 105 T 330 105"
          fill="none"
          stroke="#B8A98B"
          strokeWidth="0.7"
        />
        <path
          d="M-10 135 Q 95 105 175 135 T 330 135"
          fill="none"
          stroke="#B8A98B"
          strokeWidth="0.7"
        />
      </svg>

      {/* Passport header */}
      <div className="relative z-10 text-center">
        <p className="text-[10.5px] font-bold tracking-[0.16em] text-[#1E1E1E] uppercase sm:text-[11.5px]">
          ADVAYA VERMA PASSPORT
        </p>
        <p className="font-mono-tech mt-0.5 text-[8px] tracking-[0.18em] text-[#665E53] uppercase sm:text-[8.5px]">
          &gt;&gt;&gt; AI · ML · FULL-STACK &lt;&lt;&lt;
        </p>
      </div>

      {/* 3-zone identity body */}
      <div className="relative z-10 my-auto flex items-center gap-3 pt-1 sm:gap-3.5">
        <EngravedPortraitSvg />

        <div className="min-w-0 flex-1 space-y-1.5">
          <div>
            <p className="text-[7.5px] font-semibold tracking-[0.1em] text-[#7A746B] uppercase">
              FULL NAME
            </p>
            <p className="font-script-ink truncate text-[19px] leading-[1.05] font-semibold text-[#1E1E1E] sm:text-[21px]">
              {PASSPORT_IDENTITY_META.fullName}
            </p>
          </div>
          <div>
            <p className="text-[7.5px] font-semibold tracking-[0.1em] text-[#7A746B] uppercase">
              ISSUED AT
            </p>
            <p className="font-script-ink truncate text-[17px] leading-[1.05] font-medium text-[#1E1E1E] sm:text-[19px]">
              {PASSPORT_IDENTITY_META.issuedAt}
            </p>
          </div>
          <div>
            <p className="text-[7.5px] font-semibold tracking-[0.1em] text-[#7A746B] uppercase">
              ACADEMIC RECORD
            </p>
            <p className="font-script-ink truncate text-[17px] leading-[1.05] font-medium text-[#1E1E1E] sm:text-[18px]">
              {PASSPORT_IDENTITY_META.tenureLabel}
            </p>
          </div>
        </div>

        <div className="self-start pt-0.5">
          <VerificationInkStamp />
        </div>
      </div>

      {/* Bottom motto / bio trigger */}
      <div className="relative z-10 flex items-center gap-2 border-t border-dashed border-[#DFD8C9] pt-1.5">
        <span className="font-mono-tech flex-1 truncate text-center text-[7.5px] tracking-[0.14em] text-[#6B655D] uppercase">
          •• DATA · ML · BACKEND · FRONTEND ••
        </span>
        {onOpenBio && (
          <button
            type="button"
            onClick={onOpenBio}
            className="shrink-0 cursor-pointer rounded-full border border-[#D8CFC0] bg-[#F3EDE0] px-2 py-0.5 text-[9px] font-semibold text-[#4A463F] transition-colors hover:border-[#9B7827] hover:text-[#161616]"
          >
            Read bio
          </button>
        )}
      </div>
    </div>
  );
}

export function CapabilitiesBottomPage({
  onSelectSkillCategory,
}: {
  onSelectSkillCategory?: (cat: SkillCategory) => void;
}) {
  const totalSkills = SKILL_CATEGORIES.reduce(
    (sum, cat) => sum + skills[cat].length,
    0
  );

  return (
    <div className="flex h-full flex-col justify-between px-3 py-2.5 sm:px-3.5 sm:py-3">
      <p className="font-mono-tech text-center text-[8.5px] tracking-[0.14em] text-[#5A544C] uppercase tabular-nums">
        {SKILL_CATEGORIES.length} / {SKILL_CATEGORIES.length} DOMAINS ·{" "}
        {totalSkills} SKILLS
      </p>

      <div className="my-auto grid grid-cols-2 border-t border-b border-[#EAE4D7]">
        {SKILL_CATEGORIES.map((category, idx) => {
          const count = skills[category].length;
          const isLeftCol = idx % 2 === 0;
          const hasTopBorder = idx >= 2;
          return (
            <button
              key={category}
              type="button"
              disabled={!onSelectSkillCategory}
              onClick={() => onSelectSkillCategory?.(category)}
              className={`group flex items-center justify-between gap-1.5 px-2.5 py-2.5 text-left transition-colors ${
                onSelectSkillCategory
                  ? "cursor-pointer hover:bg-[#F3EDE0]/80"
                  : ""
              } ${isLeftCol ? "border-r border-[#EAE4D7]" : ""} ${
                hasTopBorder ? "border-t border-[#EAE4D7]" : ""
              }`}
            >
              <div className="min-w-0">
                <p className="truncate text-[10.5px] font-semibold text-[#161616] group-hover:text-[#9B7827] sm:text-[11px]">
                  {category}
                </p>
                <p className="font-mono-tech text-[8.5px] text-[#7A746B] tabular-nums">
                  {count} tools
                </p>
              </div>
              <ChecklistSealIcon active />
            </button>
          );
        })}
      </div>

      <p className="text-center text-[9.5px] text-[#7A746B]">
        Select any domain to inspect every tool &amp; framework
      </p>
    </div>
  );
}

export function StampHalfPage({
  stamps,
  onSelectStamp,
}: {
  stamps: readonly PassportStamp[];
  onSelectStamp?: (stamp: PassportStamp) => void;
}) {
  const isThreeCol = stamps.length === 3;
  return (
    <div
      className={`grid h-full ${isThreeCol ? "grid-cols-3" : "grid-cols-2"}`}
    >
      {stamps.map((stamp, idx) => (
        <button
          key={stamp.id}
          type="button"
          disabled={!onSelectStamp}
          onClick={() => onSelectStamp?.(stamp)}
          className={`group flex flex-col items-center justify-center text-center transition-colors ${
            isThreeCol ? "px-1.5 py-2" : "px-2.5 py-2"
          } ${onSelectStamp ? "cursor-pointer hover:bg-[#F3EDE0]/55" : ""} ${
            idx < stamps.length - 1
              ? "border-r border-dashed border-[#DFD8C9]"
              : ""
          }`}
        >
          <div className="transition-transform duration-200 group-hover:-translate-y-0.5">
            <PassportStampSvg
              stamp={stamp}
              size={isThreeCol ? "compact" : "grid"}
            />
          </div>
          <p
            className={`mt-1.5 line-clamp-2 font-medium text-[#2B2B29] ${
              isThreeCol
                ? "max-w-[96px] text-[8.5px] leading-[1.25] sm:text-[9px]"
                : "max-w-[136px] text-[10px] leading-[1.3] sm:text-[10.5px]"
            }`}
          >
            {stamp.caption}
          </p>
        </button>
      ))}
    </div>
  );
}

export function ExperienceTopPage({
  onOpenExperience,
}: {
  onOpenExperience?: (exp: ExperienceItem) => void;
}) {
  const item = experience[0];
  if (!item) return null;

  return (
    <div className="flex h-full flex-col justify-between px-3.5 py-2.5 sm:px-4 sm:py-3">
      <div className="flex items-start justify-between gap-2 border-b border-dashed border-[#DFD8C9] pb-2">
        <div className="min-w-0">
          <p className="font-mono-tech text-[8px] tracking-[0.14em] text-[#9B7827] uppercase">
            EXPERIENCE ENDORSEMENT
          </p>
          <h3 className="mt-0.5 truncate text-xs font-bold text-[#161616] sm:text-[13px]">
            {item.role}
          </h3>
          <p className="text-[10.5px] font-medium text-[#5A564E]">
            {item.company} · {item.location}
          </p>
        </div>
        <span className="font-mono-tech shrink-0 rounded border border-[#DFD8C9] bg-[#F3EDE0] px-1.5 py-0.5 text-[8.5px] text-[#4A463F] tabular-nums">
          {item.period}
        </span>
      </div>

      <ul className="my-auto space-y-1 py-1.5">
        {item.highlights.slice(0, 2).map((h) => (
          <li
            key={h.slice(0, 32)}
            className="flex gap-1.5 text-[10px] leading-[1.35] text-[#4A4A48]"
          >
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#C8A44D]" />
            <span className="line-clamp-2">{h}</span>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between gap-2 border-t border-[#EAE4D7] pt-1.5">
        <div className="flex flex-wrap gap-1 overflow-hidden">
          {item.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded border border-[#E5DFD2] bg-[#F3EDE0] px-1.5 py-0.5 text-[8.5px] font-medium text-[#4A463F]"
            >
              {t}
            </span>
          ))}
        </div>
        {onOpenExperience && (
          <button
            type="button"
            onClick={() => onOpenExperience(item)}
            className="shrink-0 cursor-pointer rounded-full bg-[#161616] px-2.5 py-1 text-[9px] font-medium text-white transition-colors hover:bg-[#333333]"
          >
            All {item.highlights.length} details
          </button>
        )}
      </div>
    </div>
  );
}

export function EducationBottomPage({
  onOpenEducation,
}: {
  onOpenEducation?: () => void;
}) {
  return (
    <div className="flex h-full flex-col justify-between px-3.5 py-2.5 sm:px-4 sm:py-3">
      <div className="flex items-center justify-between border-b border-dashed border-[#DFD8C9] pb-1.5">
        <p className="font-mono-tech text-[8.5px] tracking-[0.14em] text-[#5A544C] uppercase tabular-nums">
          ACADEMIC RECORD · {education.length} ENTRIES
        </p>
        {onOpenEducation && (
          <button
            type="button"
            onClick={onOpenEducation}
            className="cursor-pointer rounded-full border border-[#D8CFC0] bg-[#F3EDE0] px-2 py-0.5 text-[9px] font-semibold text-[#4A463F] transition-colors hover:border-[#9B7827] hover:text-[#161616]"
          >
            Coursework (10)
          </button>
        )}
      </div>

      <div className="my-auto divide-y divide-[#EAE4D7]">
        {education.map((edu) => (
          <div key={`${edu.degree}-${edu.period}`} className="py-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <p className="truncate text-[10.5px] font-semibold text-[#161616]">
                {edu.institution}
              </p>
              <span className="font-mono-tech shrink-0 text-[8.5px] text-[#7A746B] tabular-nums">
                {edu.period}
              </span>
            </div>
            <p className="truncate text-[9.5px] text-[#5A564E]">
              {edu.degree}
              {edu.details ? ` · ${edu.details}` : ""}
            </p>
          </div>
        ))}
      </div>

      <p className="text-center text-[9px] text-[#7A746B]">
        {profile.links.leetcode.replace("https://", "")}
      </p>
    </div>
  );
}

export function SummaryBottomPage({
  onSelectStamp,
}: {
  onSelectStamp?: (stamp: PassportStamp) => void;
}) {
  const featured = [
    PASSPORT_STAMPS[0],
    PASSPORT_STAMPS[1],
    PASSPORT_STAMPS[2],
    PASSPORT_STAMPS[9],
  ].filter((s): s is PassportStamp => Boolean(s));

  return (
    <div className="flex h-full flex-col justify-between px-3 py-2.5 sm:px-4 sm:py-3">
      <p className="font-mono-tech text-center text-[8.5px] tracking-[0.14em] text-[#5A544C] uppercase tabular-nums">
        {PASSPORT_STAMPS.length} / {PASSPORT_STAMPS.length} STAMPS COLLECTED
      </p>

      {/* Fanned stamp collage */}
      <div className="my-auto flex items-center justify-center">
        {featured.map((stamp, idx) => (
          <button
            key={stamp.id}
            type="button"
            disabled={!onSelectStamp}
            onClick={() => onSelectStamp?.(stamp)}
            aria-label={`Inspect ${stamp.stampTitle}`}
            className={`relative transition-transform hover:z-20 hover:-translate-y-1 ${
              idx > 0 ? "-ml-4 sm:-ml-3" : ""
            } ${onSelectStamp ? "cursor-pointer" : ""}`}
          >
            <PassportStampSvg stamp={stamp} size="fanned" />
          </button>
        ))}
      </div>

      {/* Machine-Readable Zone (MRZ) footer */}
      <div className="font-mono-tech overflow-hidden border-t border-[#EAE4D7] pt-1.5 text-center text-[7px] leading-[1.35] tracking-[0.14em] text-[#8E887E] uppercase select-all sm:text-[7.5px]">
        <p className="truncate">
          P&lt;IND&lt;&lt;ADVAYA&lt;VERMA&lt;&lt;PORTFOLIO&lt;2026&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
        </p>
        <p className="truncate">
          10PRJ&lt;03CRT&lt;01EXP&lt;&lt;VITAP&lt;CSE2027&lt;&lt;IDMVALLEY&lt;&lt;
        </p>
      </div>
    </div>
  );
}
