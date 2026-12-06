"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Search,
  X,
} from "lucide-react";
import {
  PROJECTS,
  SKILLS,
  type ProjectCategory,
  type ProjectItem,
} from "@/lib/portfolio-data";
import { PROJECT_MEDIA } from "@/lib/project-media";

const CATEGORY_TABS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Systems" },
  { id: "robotics", label: "Robotics & Embedded" },
  { id: "ml", label: "Machine Learning" },
  { id: "web", label: "Web Systems" },
];

const SKILL_DOMAINS = [
  "Systems & Robotics",
  "ML & Data",
  "Web & Tooling",
] as const;

function PortfolioArchitectureVisual() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0B0D14] p-6">
      <div className="flex items-center justify-between border-b border-[#1E2331] pb-3 font-mono text-xs text-[#8E96A8]">
        <span>jainsarthak.vercel.app</span>
        <span>Next.js · TypeScript · Tailwind</span>
      </div>
      <div className="my-5 grid grid-cols-3 gap-3">
        <div className="col-span-2 rounded-lg border border-[#232836] bg-[#12151F] p-4">
          <div className="text-xs text-[#A599FF]">App Router</div>
          <div className="mt-1 font-display text-base font-semibold text-[#F3F4F6]">
            Server-Rendered Profile & Interactive Modules
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
            Typed content schemas, responsive grids, and automated GitHub-to-Vercel
            deploys.
          </p>
        </div>
        <div className="flex flex-col justify-between rounded-lg border border-[#232836] bg-[#12151F] p-4 font-mono text-xs">
          <span className="text-[#8E96A8]">Deploy</span>
          <div>
            <div className="text-sm font-semibold text-[#F9FAFB]">Vercel</div>
            <div className="mt-0.5 text-[11px] text-[#9CA3AF]">CI/CD Ready</div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-xs text-[#8E96A8]">
        <span>Version controlled via GitHub</span>
        <span className="font-mono tabular-nums">100% TypeScript</span>
      </div>
    </div>
  );
}

export default function ProjectsExplorer() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === "all" || project.category === activeCategory;

      const matchesSkill =
        !selectedSkill ||
        SKILLS.find((s) => s.name === selectedSkill)?.projectIds.includes(
          project.id
        ) ||
        project.stack.some(
          (item) => item.toLowerCase() === selectedSkill.toLowerCase()
        );

      const matchesQuery =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.stack.some((s) => s.toLowerCase().includes(query));

      return matchesCategory && matchesSkill && matchesQuery;
    });
  }, [activeCategory, selectedSkill, searchQuery]);

  const activeSkillDetails = useMemo(
    () => SKILLS.find((s) => s.name === selectedSkill) ?? null,
    [selectedSkill]
  );

  const hasActiveFilters =
    activeCategory !== "all" || selectedSkill !== null || searchQuery.trim() !== "";

  const clearAllFilters = () => {
    setActiveCategory("all");
    setSelectedSkill(null);
    setSearchQuery("");
  };

  const handleCopySnippet = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedSnippet(true);
      setTimeout(() => setCopiedSnippet(false), 1800);
    } catch {
      setCopiedSnippet(false);
    }
  };

  return (
    <section
      id="projects"
      className="border-t border-[#1A1E2B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Heading & Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#A599FF]">
              Featured Engineering Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl text-balance">
              Projects built for deterministic performance.
            </h2>
            <p className="mt-3 text-base text-[#9CA3AF]">
              Filter by domain, search technologies, or select a skill below to trace
              how each tool is applied across shipped systems.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or stack..."
              aria-label="Search projects or stack"
              className="h-11 w-full rounded-lg border border-[#232836] bg-[#0F1219] pr-9 pl-10 text-sm text-[#F3F4F6] placeholder-[#6B7280] transition-colors focus:border-[#7B68EE] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#8E96A8] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive Category Segmented Bar + Results Count */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#1E2331] bg-[#0D0F16] p-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B68EE] ${
                    isActive
                      ? "bg-[#7B68EE] text-white"
                      : "text-[#9CA3AF] hover:bg-[#161A24] hover:text-[#F3F4F6]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-xs text-[#9CA3AF]">
            <span className="font-mono tabular-nums">
              Showing {filteredProjects.length} of {PROJECTS.length} systems
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="font-medium text-[#A599FF] underline underline-offset-4 transition-colors hover:text-[#C4BCFF] whitespace-nowrap shrink-0"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Active Skill Context Notice */}
        {activeSkillDetails && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#2C2A4D] bg-[#131426] px-4 py-3 text-sm">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-semibold text-[#F9FAFB]">
                Skill filter: {activeSkillDetails.name}
              </span>
              <span aria-hidden="true" className="text-[#6B7280]">
                ·
              </span>
              <span className="text-[#C5CBD8]">{activeSkillDetails.context}</span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="text-xs font-medium text-[#A599FF] hover:text-white whitespace-nowrap shrink-0"
            >
              Remove skill filter
            </button>
          </div>
        )}

        {/* Project Cards Grid */}
        {filteredProjects.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#1E2331] bg-[#0E1118] transition-colors duration-200 hover:border-[#343C54]"
              >
                {/* Visual Frame */}
                <button
                  type="button"
                  onClick={() => {
                    setCopiedSnippet(false);
                    setActiveProject(project);
                  }}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#1E2331] bg-[#0A0C12] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7B68EE]"
                  aria-label={`Inspect ${project.title}`}
                >
                  {project.mediaKey === "portfolio" ? (
                    <PortfolioArchitectureVisual />
                  ) : (
                    <>
                      <Image
                        src={PROJECT_MEDIA[project.mediaKey]}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        referrerPolicy="no-referrer"
                        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1118]/75 via-transparent to-transparent" />
                    </>
                  )}
                </button>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Quiet unboxed metadata line */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#8E96A8]">
                      <span className="text-[#A599FF]">{project.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.yearOrContext}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-[#F9FAFB]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#9CA3AF]">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#B8C0D0]">
                      {project.summary}
                    </p>

                    {/* Clean unboxed stack list */}
                    <div className="mt-5 border-t border-[#1A1E2B] pt-4 text-xs font-mono text-[#9CA3AF]">
                      {project.stack.join(" · ")}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setCopiedSnippet(false);
                        setActiveProject(project);
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#282E40] bg-[#141824] px-4 py-2 text-xs font-semibold text-[#F3F4F6] transition-colors hover:border-[#7B68EE] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B68EE]"
                    >
                      Inspect System
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A599FF] transition-colors hover:text-[#C4BCFF] whitespace-nowrap shrink-0"
                      >
                        Live Site
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-[#1E2331] bg-[#0D1017] p-12 text-center">
            <p className="font-display text-lg font-semibold text-[#F3F4F6]">
              No matching systems found
            </p>
            <p className="mt-2 text-sm text-[#9CA3AF]">
              Try clearing your search query or switching back to all project domains.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#7B68EE] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6A56E0]"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Interactive Skills Matrix */}
        <div
          id="skills"
          className="mt-20 border-t border-[#1A1E2B] pt-16 scroll-mt-20"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#A599FF]">
                Interactive Technical Matrix
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F9FAFB]">
                Skills & Engineering Tooling
              </h3>
            </div>
            <p className="text-sm text-[#8E96A8]">
              Select any technology to cross-filter matching projects above.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {SKILL_DOMAINS.map((domain) => {
              const domainSkills = SKILLS.filter((s) => s.domain === domain);
              return (
                <div
                  key={domain}
                  className="rounded-2xl border border-[#1E2331] bg-[#0D1017] p-6"
                >
                  <div className="flex items-center justify-between border-b border-[#1B202E] pb-3.5">
                    <h4 className="font-display text-base font-semibold text-[#F3F4F6]">
                      {domain}
                    </h4>
                    <span className="font-mono text-xs text-[#7D8596] tabular-nums">
                      {domainSkills.length} tools
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col gap-2">
                    {domainSkills.map((skill) => {
                      const isSelected = selectedSkill === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() =>
                            setSelectedSkill((prev) =>
                              prev === skill.name ? null : skill.name
                            )
                          }
                          aria-pressed={isSelected}
                          className={`group flex w-full items-start justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B68EE] ${
                            isSelected
                              ? "border-[#7B68EE] bg-[#16172B]"
                              : "border-transparent bg-[#111520]/70 hover:border-[#2A3044] hover:bg-[#141824]"
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[#F3F4F6]">
                              {skill.name}
                            </div>
                            <p className="mt-0.5 text-xs leading-relaxed text-[#9CA3AF]">
                              {skill.context}
                            </p>
                          </div>
                          <span className="font-mono text-xs text-[#8E96A8] tabular-nums shrink-0 pt-0.5">
                            {skill.projectIds.length}{" "}
                            {skill.projectIds.length === 1 ? "sys" : "sys"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#282E40] bg-[#0D1017] shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#1E2331] bg-[#0D1017]/95 px-6 py-4 backdrop-blur-md">
                <div className="min-w-0">
                  <div className="text-xs text-[#A599FF]">
                    {activeProject.categoryLabel} · {activeProject.yearOrContext}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="truncate font-display text-xl font-bold text-[#F9FAFB]"
                  >
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#282E40] text-[#D1D5DB] transition-colors hover:border-[#3E4762] hover:text-white shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B68EE]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6">
                {/* Media Preview */}
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#1E2331] bg-[#090B10]">
                  {activeProject.mediaKey === "portfolio" ? (
                    <PortfolioArchitectureVisual />
                  ) : (
                    <Image
                      src={PROJECT_MEDIA[activeProject.mediaKey]}
                      alt={activeProject.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 768px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  )}
                </div>

                {/* Key Metrics Row */}
                <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#1E2331] bg-[#1E2331] sm:grid-cols-3">
                  {activeProject.metrics.map((metric) => (
                    <div key={metric.label} className="bg-[#11141E] p-4">
                      <div className="text-xs text-[#8E96A8]">{metric.label}</div>
                      <div className="mt-1 font-mono text-sm font-semibold text-[#F9FAFB] tabular-nums">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary & Architecture Note */}
                <div className="mt-6 space-y-5">
                  <div>
                    <h4 className="text-sm font-semibold text-[#F3F4F6]">
                      Engineering Outcomes
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#C5CBD8]">
                      {activeProject.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-[#7B68EE] shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-[#1B202E] pt-5">
                    <h4 className="text-sm font-semibold text-[#F3F4F6]">
                      Architecture Note
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A8B8]">
                      {activeProject.architectureNote}
                    </p>
                  </div>

                  {/* Code Excerpt */}
                  <div className="overflow-hidden rounded-xl border border-[#1E2331] bg-[#0A0C12]">
                    <div className="flex items-center justify-between border-b border-[#1B202E] px-4 py-2.5">
                      <span className="font-mono text-xs text-[#9CA3AF]">
                        {activeProject.codeExcerpt.filename}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopySnippet(activeProject.codeExcerpt.code)
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A8B8] transition-colors hover:text-white"
                      >
                        {copiedSnippet ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#A599FF]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Snippet
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-[#D8DEE9]">
                      <code>{activeProject.codeExcerpt.code}</code>
                    </pre>
                  </div>

                  {/* Stack & External CTA */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1B202E] pt-5">
                    <div className="font-mono text-xs text-[#9CA3AF]">
                      {activeProject.stack.join(" · ")}
                    </div>
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#7B68EE] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6A56E0] whitespace-nowrap shrink-0"
                      >
                        Open Live Deployment
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
