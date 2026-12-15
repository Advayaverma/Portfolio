import { useState } from "react";
import {
  Award,
  Briefcase,
  ChevronRight,
  Code2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import {
  PASSPORT_STAMPS,
  SKILL_CATEGORIES,
  type SkillCategory,
} from "../../data/passportMapping";
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skills,
} from "../../data/portfolio";
import { PassportStampSvg } from "../artwork/PassportStampSvg";

interface ArchiveHubViewProps {
  onOpenPassport: () => void;
}

export function ArchiveHubView({ onOpenPassport }: ArchiveHubViewProps) {
  const [activeSkillCat, setActiveSkillCat] = useState<SkillCategory>(
    SKILL_CATEGORIES[0] ?? "ML / AI"
  );
  const [showCoursework, setShowCoursework] = useState(true);

  const bannerStamps = PASSPORT_STAMPS.slice(0, 4);

  return (
    <div className="min-h-dvh bg-[#121212] px-4 py-6 text-[#F5F3EE] sm:px-6 sm:py-10">
      <div className="mx-auto max-w-4xl space-y-10">
        {/* Top Entry Card (Screen G — 00:38–00:39) */}
        <section
          aria-label="Interactive Portfolio Passport Entry"
          className="relative overflow-hidden rounded-[18px] bg-[#FBF8F0] p-6 text-[#161616] sm:p-8"
        >
          <div className="relative z-10 max-w-md space-y-2.5">
            <p className="font-mono-tech text-[10.5px] font-semibold tracking-[0.14em] text-[#9B7827] uppercase">
              PORTFOLIO 2026 RECAP
            </p>
            <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] text-[#161616] sm:text-3xl">
              {profile.name}
            </h1>
            <p className="text-sm leading-relaxed text-[#4A4A48]">
              {profile.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={onOpenPassport}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#161616] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#333333]"
              >
                Open Passport Story
                <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
              <a
                href={profile.resumeFile}
                download
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CFC0] bg-white px-4 py-2 text-xs font-semibold text-[#161616] transition-colors hover:border-[#9B7827]"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
                Resume PDF
              </a>
            </div>
          </div>

          {/* Right-edge layered stamp collage */}
          <div
            aria-hidden="true"
            className="pointer-events-none mt-4 flex items-center justify-end gap-1 sm:mt-0 sm:absolute sm:top-1/2 sm:right-5 sm:-translate-y-1/2"
          >
            {bannerStamps.map((stamp, idx) => (
              <div
                key={stamp.id}
                className={`${idx > 0 ? "-ml-6 sm:-ml-5" : ""} opacity-90`}
              >
                <PassportStampSvg stamp={stamp} size="fanned" />
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section className="space-y-3">
          <SectionLabel eyebrow="01 · ABOUT" title="Profile & Summary" />
          <div className="rounded-2xl border border-white/10 bg-[#181818] p-6">
            <p className="text-sm leading-relaxed text-[#D8D6D0] sm:text-[15px]">
              {profile.summary}
            </p>
          </div>
        </section>

        {/* Skills */}
        <section className="space-y-4">
          <SectionLabel
            eyebrow="02 · CAPABILITIES"
            title="Technical Skills"
          />
          <div className="flex flex-wrap gap-2">
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveSkillCat(category)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeSkillCat === category
                    ? "bg-[#C8A44D] text-[#111111]"
                    : "border border-white/12 bg-[#1A1A1A] text-[#B5B3AE] hover:text-white"
                }`}
              >
                {category} ({skills[category].length})
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#181818] p-5">
            <div className="flex flex-wrap gap-2">
              {skills[activeSkillCat].map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/10 bg-[#202020] px-3 py-1.5 text-xs font-medium text-[#E5E3DD]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="space-y-4">
          <SectionLabel
            eyebrow="03 · BUILDS"
            title={`Projects (${projects.length})`}
          />
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project, idx) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#181818] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#C8A44D] uppercase tabular-nums">
                      STAMP {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="flex gap-1.5">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="rounded-lg border border-white/10 p-1.5 text-[#B5B3AE] transition-colors hover:border-[#C8A44D]/50 hover:text-[#D9B664]"
                        >
                          <Github className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} Live Demo`}
                          className="rounded-lg border border-white/10 p-1.5 text-[#B5B3AE] transition-colors hover:border-[#C8A44D]/50 hover:text-[#D9B664]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </a>
                      )}
                    </div>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-[#F5F3EE]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B5B3AE]">
                    {project.description}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {project.highlights.map((h) => (
                      <li
                        key={h.slice(0, 36)}
                        className="flex gap-2 text-xs leading-relaxed text-[#D8D6D0]"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#C8A44D]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/8 pt-3">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-white/6 px-2 py-0.5 text-[11px] text-[#C8C5BE]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="space-y-4">
          <SectionLabel eyebrow="04 · TRACK RECORD" title="Experience" />
          <div className="space-y-4">
            {experience.map((exp) => (
              <article
                key={`${exp.company}-${exp.period}`}
                className="rounded-2xl border border-white/10 bg-[#181818] p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#C8A44D]">
                      <Briefcase className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#F5F3EE]">
                        {exp.role}
                      </h3>
                      <p className="text-xs text-[#C8A44D]">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-tech text-xs text-[#A6A39D] tabular-nums">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2">
                  {exp.highlights.map((h) => (
                    <li
                      key={h.slice(0, 40)}
                      className="flex gap-2 text-xs leading-relaxed text-[#D8D6D0] sm:text-[13px]"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#C8A44D]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-white/6 px-2.5 py-1 text-[11px] text-[#C8C5BE]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <div className="grid gap-6 md:grid-cols-2">
          <section className="space-y-4">
            <SectionLabel eyebrow="05 · ACADEMICS" title="Education" />
            <div className="space-y-3">
              {education.map((edu, idx) => (
                <div
                  key={`${edu.degree}-${edu.period}`}
                  className="rounded-2xl border border-white/10 bg-[#181818] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <GraduationCap
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A44D]"
                        strokeWidth={1.5}
                      />
                      <div>
                        <h3 className="text-sm font-semibold text-[#F5F3EE]">
                          {edu.institution}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#B5B3AE]">
                          {edu.degree}
                          {edu.details ? ` · ${edu.details}` : ""}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-tech shrink-0 text-[11px] text-[#8E8C88] tabular-nums">
                      {edu.period}
                    </span>
                  </div>

                  {edu.coursework.length > 0 && idx === 0 && (
                    <div className="mt-3 border-t border-white/8 pt-2.5">
                      <button
                        type="button"
                        onClick={() => setShowCoursework((prev) => !prev)}
                        className="cursor-pointer text-xs font-medium text-[#C8A44D] hover:underline"
                      >
                        {showCoursework
                          ? "Hide coursework"
                          : `Show coursework (${edu.coursework.length})`}
                      </button>
                      {showCoursework && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {edu.coursework.map((course) => (
                            <span
                              key={course}
                              className="rounded bg-white/6 px-2 py-0.5 text-[11px] text-[#D8D6D0]"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <SectionLabel
              eyebrow="06 · CREDENTIALS"
              title="Certifications"
            />
            <div className="space-y-3">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#181818] p-4"
                >
                  <Award
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A44D]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-[#F5F3EE]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#A6A39D]">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Contact Footer */}
        <footer className="rounded-2xl border border-white/10 bg-[#181818] p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#C8A44D] uppercase">
                CONTACT
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#D8D6D0]">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#D9B664]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C8A44D]" strokeWidth={1.5} />
                  {profile.email}
                </a>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="font-mono-tech inline-flex items-center gap-1.5 tabular-nums hover:text-[#D9B664]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C8A44D]" strokeWidth={1.5} />
                  {profile.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-[#222222] text-[#D8D6D0] hover:border-[#C8A44D]/60 hover:text-[#D9B664]"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-[#222222] text-[#D8D6D0] hover:border-[#C8A44D]/60 hover:text-[#D9B664]"
              >
                <Github className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={profile.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-[#222222] text-[#D8D6D0] hover:border-[#C8A44D]/60 hover:text-[#D9B664]"
              >
                <Code2 className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

function SectionLabel({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#C8A44D] uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-1 text-xl font-semibold tracking-[-0.015em] text-[#F5F3EE]">
        {title}
      </h2>
    </div>
  );
}
