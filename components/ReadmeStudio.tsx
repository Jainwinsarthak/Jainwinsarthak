"use client";

import { useMemo, useState } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Check, Copy, Download, RotateCcw } from "lucide-react";

type ViewMode = "preview" | "split" | "raw";

interface ReadmeStudioProps {
  initialMarkdown: string;
}

/**
 * Normalizes GitHub-profile HTML wrapper blocks in README.md into clean,
 * safe Markdown so react-markdown renders every section without raw HTML injection.
 */
function sanitizeProfileMarkdownForPreview(source: string): string {
  const cleaned = source
    // Remove HTML comments
    .replace(/<!--[\s\S]*?-->/g, "")
    // Remove external capsule-render / typing-svg / picture / badge img tags
    .replace(/<picture>[\s\S]*?<\/picture>/gi, "")
    .replace(/<img[^>]*>/gi, "")
    // Convert anchor links with no inner text left after img removal into clean links
    .replace(/<a\s+href="([^"]+)"[^>]*>\s*<\/a>/gi, "")
    .replace(/<a\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, "[$2]($1)")
    // Convert <sub> footer line into emphasized text
    .replace(/<sub>([\s\S]*?)<\/sub>/gi, "\n*$1*\n")
    // Strip structural wrapper tags
    .replace(/<\/?(div|p)[^>]*>/gi, "\n")
    // Replace markdown image-only badges like [![Typing SVG](...)](...) or ![C++](...) with clean text
    .replace(/\[!\[([^\]]*)\]\([^)]+\)\]\([^)]+\)/g, "")
    .replace(/!\[([^\]]+)\]\(https:\/\/img\.shields\.io[^)]+\)/g, "`$1`")
    // Collapse excess blank lines
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return cleaned;
}

export default function ReadmeStudio({ initialMarkdown }: ReadmeStudioProps) {
  const [draft, setDraft] = useState(initialMarkdown);
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [copied, setCopied] = useState(false);

  const isModified = draft !== initialMarkdown;

  const stats = useMemo(() => {
    const lines = draft.split("\n").length;
    const words = draft.trim() ? draft.trim().split(/\s+/).length : 0;
    return { lines, words };
  }, [draft]);

  const renderedMarkdown = useMemo(
    () => sanitizeProfileMarkdownForPreview(draft),
    [draft]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([draft], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "README.md";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setDraft(initialMarkdown);
  };

  return (
    <section
      id="readme-studio"
      className="border-t border-[#1A1E2B] py-20 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#A599FF]">
              Live Repository File
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl text-balance">
              GitHub Profile README Studio
            </h2>
            <p className="mt-3 text-base text-[#9CA3AF]">
              Loaded directly from this repository&apos;s{" "}
              <code className="font-mono text-sm text-[#D1D5DB]">README.md</code>.
              Test edits in real time, preview the formatted output, and copy or export
              your updated Markdown cleanly.
            </p>
          </div>

          {/* Workspace Toolbar */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="tablist"
              aria-label="README studio layout"
              className="inline-flex items-center gap-1 rounded-lg border border-[#1E2331] bg-[#0D1017] p-1"
            >
              {(
                [
                  { id: "preview", label: "Preview" },
                  { id: "split", label: "Split" },
                  { id: "raw", label: "Raw" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={viewMode === tab.id}
                  onClick={() => setViewMode(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === tab.id
                      ? "bg-[#1C2132] text-white"
                      : "text-[#8E96A8] hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#7B68EE] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6A56E0] whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied Markdown
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Markdown
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#232836] bg-[#10131B] px-3.5 py-2 text-xs font-medium text-[#D1D5DB] transition-colors hover:border-[#3A4259] hover:text-white whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              Export .md
            </button>

            {isModified && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#2C2A4D] bg-[#141528] px-3.5 py-2 text-xs font-medium text-[#A599FF] transition-colors hover:border-[#7B68EE] hover:text-white whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Studio Workspace */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#1E2331] bg-[#0C0F16]">
          {/* Subtle File Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1A1E2B] bg-[#10131C] px-5 py-3 text-xs text-[#9CA3AF]">
            <div className="flex items-center gap-2.5 font-mono">
              <span className="text-[#E5E7EB]">README.md</span>
              <span aria-hidden="true" className="text-[#4B5563]">
                ·
              </span>
              <span>{isModified ? "Local draft modified" : "Synced with repo file"}</span>
            </div>
            <div className="flex items-center gap-3 font-mono tabular-nums">
              <span>{stats.lines} lines</span>
              <span aria-hidden="true" className="text-[#4B5563]">
                ·
              </span>
              <span>{stats.words} words</span>
            </div>
          </div>

          {/* Panes */}
          <div
            className={`grid grid-cols-1 ${
              viewMode === "split" ? "lg:grid-cols-2 lg:divide-x lg:divide-[#1A1E2B]" : ""
            }`}
          >
            {(viewMode === "raw" || viewMode === "split") && (
              <div className="flex flex-col bg-[#0A0C12]">
                <label htmlFor="readme-editor" className="sr-only">
                  README Markdown editor
                </label>
                <textarea
                  id="readme-editor"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  spellCheck={false}
                  className="h-[540px] w-full resize-none bg-transparent p-5 font-mono text-[13px] leading-6 text-[#D8DEE9] focus:outline-none"
                />
              </div>
            )}

            {(viewMode === "preview" || viewMode === "split") && (
              <div className="h-[540px] overflow-y-auto bg-[#0D1017] p-6 sm:p-8">
                {/* Clean Safe Header Banner Representing README Top Section */}
                <div className="mb-6 rounded-xl border border-[#232836] bg-[#111524] p-6 text-center">
                  <div className="font-display text-2xl font-bold tracking-tight text-white">
                    Sarthak Jain
                  </div>
                  <p className="mt-1.5 font-mono text-xs text-[#A599FF]">
                    C++ · Python · Robotics · DSA
                  </p>
                  <p className="mt-2 text-xs text-[#9CA3AF]">
                    Global Runner-Up · TechnoXian 8.0 World Robotics · Open to Software
                    Engineering Internships
                  </p>
                </div>

                <div className="readme-prose">
                  <Markdown remarkPlugins={[remarkGfm]}>
                    {renderedMarkdown}
                  </Markdown>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
