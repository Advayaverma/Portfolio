import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Award,
  Briefcase,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  User,
  X,
} from "lucide-react";
import {
  SKILL_CATEGORIES,
  type CertificationItem,
  type ExperienceItem,
  type ProjectItem,
  type SkillCategory,
} from "../../data/passportMapping";
import { education, profile, skills } from "../../data/portfolio";

export type DetailModalPayload =
  | { type: "project"; project: ProjectItem }
  | { type: "certification"; certification: CertificationItem }
  | { type: "skills"; category: SkillCategory }
  | { type: "bio" }
  | { type: "experience"; experience: ExperienceItem }
  | { type: "education" };

interface DetailDrawerProps {
  payload: DetailModalPayload | null;
  onClose: () => void;
  onChangeSkillCategory: (category: SkillCategory) => void;
}

export function DetailDrawer({
  payload,
  onClose,
  onChangeSkillCategory,
}: DetailDrawerProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!payload) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [payload, onClose]);

  return (
    <AnimatePresence>
      {payload && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85dvh] w-full max-w-[520px] overflow-y-auto rounded-t-[20px] border border-[#DDD6C5] bg-[#FAF7F0] p-5 text-[#161616] shadow-2xl sm:rounded-[20px] sm:p-6"
          >
            {/* Project Detail */}
            {payload.type === "project" && (
              <div>
                <div className="flex items-start justify-between gap-3 border-b border-[#EAE4D7] pb-3.5">
                  <div>
                    <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#9B7827] uppercase">
                      PROJECT RECORD
                    </p>
                    <h3 className="mt-1 text-lg leading-snug font-semibold text-[#161616]">
                      {payload.project.title}
                    </h3>
                  </div>
                  <CloseButton onClose={onClose} />
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-[#4A4A48]">
                  {payload.project.description}
                </p>

                <div className="mt-4">
                  <p className="font-mono-tech text-[10px] tracking-[0.12em] text-[#7A746B] uppercase">
                    Key Engineering Highlights
                  </p>
                  <ul className="mt-2 space-y-2">
                    {payload.project.highlights.map((item) => (
                      <li
                        key={item.slice(0, 40)}
                        className="flex gap-2 text-[13px] leading-relaxed text-[#2D2D2B]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8A44D]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4">
                  <p className="font-mono-tech text-[10px] tracking-[0.12em] text-[#7A746B] uppercase">
                    Technology Stack
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {payload.project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#E5DFD2] bg-[#F3EDE0] px-2.5 py-1 text-xs font-medium text-[#3C3933]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {(payload.project.github || payload.project.demo) && (
                  <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[#EAE4D7] pt-4">
                    {payload.project.github && (
                      <a
                        href={payload.project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#161616] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#333333]"
                      >
                        <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                        Source on GitHub
                      </a>
                    )}
                    {payload.project.demo && (
                      <a
                        href={payload.project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CFC0] bg-white px-4 py-2 text-xs font-medium text-[#161616] transition-colors hover:border-[#9B7827]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                        Live Demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Certification Detail */}
            {payload.type === "certification" && (
              <div>
                <div className="flex items-start justify-between gap-3 border-b border-[#EAE4D7] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5DFD2] bg-[#F3EDE0] text-[#9B7827]">
                      <Award className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#9B7827] uppercase">
                        VERIFIED CREDENTIAL
                      </p>
                      <h3 className="mt-0.5 text-base leading-snug font-semibold text-[#161616]">
                        {payload.certification.title}
                      </h3>
                    </div>
                  </div>
                  <CloseButton onClose={onClose} />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-[#EAE4D7] bg-[#F3EDE0]/65 p-3.5">
                  <div>
                    <p className="font-mono-tech text-[9.5px] tracking-[0.12em] text-[#7A746B] uppercase">
                      Issuing Organization
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#161616]">
                      {payload.certification.issuer}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[9.5px] tracking-[0.12em] text-[#7A746B] uppercase">
                      Date Issued
                    </p>
                    <p className="font-mono-tech mt-1 text-xs font-medium text-[#161616] tabular-nums">
                      {payload.certification.date}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Skills Detail */}
            {payload.type === "skills" && (
              <div>
                <div className="flex items-start justify-between gap-3 border-b border-[#EAE4D7] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5DFD2] bg-[#F3EDE0] text-[#9B7827]">
                      <Layers className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#9B7827] uppercase">
                        CAPABILITIES LEDGER
                      </p>
                      <h3 className="mt-0.5 text-base font-semibold text-[#161616]">
                        {payload.category}
                      </h3>
                    </div>
                  </div>
                  <CloseButton onClose={onClose} />
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {SKILL_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => onChangeSkillCategory(cat)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                        cat === payload.category
                          ? "bg-[#161616] text-white"
                          : "border border-[#E5DFD2] bg-[#F3EDE0] text-[#4A463F] hover:border-[#9B7827]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-2 rounded-xl border border-[#EAE4D7] bg-white/70 p-4">
                  {skills[payload.category].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#E5DFD2] bg-[#FBF9F2] px-3 py-1.5 text-xs font-medium text-[#161616]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Bio Detail */}
            {payload.type === "bio" && (
              <div>
                <div className="flex items-start justify-between gap-3 border-b border-[#EAE4D7] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5DFD2] bg-[#F3EDE0] text-[#9B7827]">
                      <User className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#9B7827] uppercase">
                        PROFILE SUMMARY
                      </p>
                      <h3 className="mt-0.5 text-base font-semibold text-[#161616]">
                        {profile.name}
                      </h3>
                    </div>
                  </div>
                  <CloseButton onClose={onClose} />
                </div>

                <p className="mt-3 text-xs font-medium text-[#7A746B]">
                  {profile.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#2D2D2B]">
                  {profile.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-[#EAE4D7] pt-4">
                  <a
                    href={profile.resumeFile}
                    download
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#161616] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#333333]"
                  >
                    <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
                    Download Resume PDF
                  </a>
                </div>
              </div>
            )}

            {/* Experience Detail */}
            {payload.type === "experience" && (
              <div>
                <div className="flex items-start justify-between gap-3 border-b border-[#EAE4D7] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5DFD2] bg-[#F3EDE0] text-[#9B7827]">
                      <Briefcase className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#9B7827] uppercase">
                        EXPERIENCE RECORD
                      </p>
                      <h3 className="mt-0.5 text-base font-semibold text-[#161616]">
                        {payload.experience.role} — {payload.experience.company}
                      </h3>
                    </div>
                  </div>
                  <CloseButton onClose={onClose} />
                </div>

                <p className="font-mono-tech mt-3 text-xs text-[#5A564E] tabular-nums">
                  {payload.experience.period} · {payload.experience.location}
                </p>

                <ul className="mt-3.5 space-y-2">
                  {payload.experience.highlights.map((h) => (
                    <li
                      key={h.slice(0, 40)}
                      className="flex gap-2 text-[13px] leading-relaxed text-[#2D2D2B]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8A44D]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#EAE4D7] pt-3.5">
                  {payload.experience.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[#E5DFD2] bg-[#F3EDE0] px-2.5 py-1 text-xs font-medium text-[#3C3933]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Education Detail */}
            {payload.type === "education" && (
              <div>
                <div className="flex items-start justify-between gap-3 border-b border-[#EAE4D7] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5DFD2] bg-[#F3EDE0] text-[#9B7827]">
                      <GraduationCap className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#9B7827] uppercase">
                        ACADEMIC HISTORY
                      </p>
                      <h3 className="mt-0.5 text-base font-semibold text-[#161616]">
                        Education &amp; Coursework
                      </h3>
                    </div>
                  </div>
                  <CloseButton onClose={onClose} />
                </div>

                <div className="mt-4 space-y-3">
                  {education.map((edu) => (
                    <div
                      key={`${edu.degree}-${edu.period}`}
                      className="rounded-xl border border-[#EAE4D7] bg-white/70 p-3.5"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-[#161616]">
                          {edu.institution}
                        </p>
                        <span className="font-mono-tech shrink-0 text-[11px] text-[#7A746B] tabular-nums">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#4A4A48]">
                        {edu.degree}
                        {edu.details ? ` · ${edu.details}` : ""}
                      </p>

                      {edu.coursework.length > 0 && (
                        <div className="mt-3 border-t border-[#EAE4D7] pt-2.5">
                          <p className="font-mono-tech mb-1.5 text-[9.5px] tracking-[0.12em] text-[#7A746B] uppercase">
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
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label="Close detail dialog"
      className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E5DFD2] bg-[#F3EDE0] text-[#4A463F] transition-colors hover:border-[#9B7827] hover:text-[#161616]"
    >
      <X className="h-4 w-4" strokeWidth={1.75} />
    </button>
  );
}
