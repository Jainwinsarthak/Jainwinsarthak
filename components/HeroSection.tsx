"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Image as ImageIcon,
} from "lucide-react";
import { PROFILE_SPEC, PROOF_METRICS } from "@/lib/portfolio-data";
import { HERO_MEDIA } from "@/lib/project-media";

export default function HeroSection() {
  const [rightMode, setRightMode] = useState<"visual" | "cpp">("visual");
  const [copiedCpp, setCopiedCpp] = useState(false);

  const handleCopyCpp = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_SPEC.cppSnippet);
      setCopiedCpp(true);
      setTimeout(() => setCopiedCpp(false), 1800);
    } catch {
      setCopiedCpp(false);
    }
  };

  return (
    <section id="top" className="relative pt-12 pb-16 lg:pt-18 lg:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Asymmetric 2-column Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              {/* Quiet unboxed metadata kicker */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#9CA3AF]">
                <span>{PROFILE_SPEC.role}</span>
                <span aria-hidden="true" className="text-[#4B5563]">
                  ·
                </span>
                <span>{PROFILE_SPEC.location}</span>
                <span aria-hidden="true" className="text-[#4B5563]">
                  ·
                </span>
                <span className="text-[#A599FF]">{PROFILE_SPEC.availability}</span>
              </div>

              <h1 className="mt-5 font-display text-[clamp(2.35rem,4.1vw,3.65rem)] font-bold leading-[1.06] tracking-tight text-[#F9FAFB] text-balance">
                {PROFILE_SPEC.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A8B8]">
                {PROFILE_SPEC.subheadline}
              </p>

              {/* Primary and secondary actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7B68EE] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#6A56E0] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A599FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090C]"
                >
                  Explore Projects
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#readme-studio"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#272D3D] bg-[#10131B] px-5 py-2.5 text-sm font-medium text-[#E5E7EB] transition-colors duration-150 hover:border-[#3D465E] hover:bg-[#161A24] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B68EE]"
                >
                  Open README Studio
                </a>
              </div>
            </div>

            {/* Quiet direct links bar */}
            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#1D2130] pt-6 text-sm text-[#9CA3AF]">
              <a
                href={PROFILE_SPEC.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F9FAFB]"
              >
                GitHub
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <span aria-hidden="true" className="text-[#374151]">
                /
              </span>
              <a
                href={PROFILE_SPEC.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F9FAFB]"
              >
                LinkedIn
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <span aria-hidden="true" className="text-[#374151]">
                /
              </span>
              <a
                href={PROFILE_SPEC.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F9FAFB]"
              >
                jainsarthak.vercel.app
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right Visual & C++ Class Inspector Panel */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#232836] bg-[#101219] lg:col-span-6"
          >
            {/* Panel Mode Toolbar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#1E2331] px-4 py-3">
              <div
                role="tablist"
                aria-label="Hero showcase mode"
                className="inline-flex items-center gap-1 rounded-lg bg-[#0A0C10] p-1 border border-[#1E2331]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={rightMode === "visual"}
                  onClick={() => setRightMode("visual")}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    rightMode === "visual"
                      ? "bg-[#1C2030] text-white"
                      : "text-[#8E96A8] hover:text-[#E5E7EB]"
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  Hardware Bench
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={rightMode === "cpp"}
                  onClick={() => setRightMode("cpp")}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    rightMode === "cpp"
                      ? "bg-[#1C2030] text-white"
                      : "text-[#8E96A8] hover:text-[#E5E7EB]"
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  SarthakJain.hpp
                </button>
              </div>

              {rightMode === "cpp" ? (
                <button
                  type="button"
                  onClick={handleCopyCpp}
                  className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#A1A8B8] transition-colors hover:bg-[#191D29] hover:text-white whitespace-nowrap shrink-0"
                >
                  {copiedCpp ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#A599FF]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy C++
                    </>
                  )}
                </button>
              ) : (
                <span className="font-mono text-xs text-[#7D8596] whitespace-nowrap shrink-0">
                  C++ · Python · Robotics
                </span>
              )}
            </div>

            {/* Panel Body */}
            {rightMode === "visual" ? (
              <div className="relative min-h-[300px] flex-1 bg-[#0C0E14]">
                <Image
                  src={HERO_MEDIA}
                  alt="CNC-machined combat robot chassis and microcontroller bench"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090C]/90 via-[#08090C]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs font-medium text-[#C5CBD8]">
                    Robotics Control Systems & Embedded Firmware
                  </p>
                  <p className="mt-1 text-sm text-[#E5E7EB]">
                    Built for deterministic behavior under competitive arena stress.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex min-h-[300px] flex-1 flex-col justify-between bg-[#0B0D13] p-6">
                <pre className="overflow-x-auto font-mono text-[13px] leading-7 text-[#D8DEE9]">
                  <code>
                    <span className="text-[#A599FF]">class</span>{" "}
                    <span className="text-[#F9FAFB] font-semibold">SarthakJain</span>{" "}
                    {"{\n"}
                    <span className="text-[#A599FF]">public</span>
                    {":\n"}
                    {"    std::string focus = "}
                    <span className="text-[#9EE6CF]">
                      &quot;Systems Programming, Robotics, and DSA&quot;
                    </span>
                    {";\n"}
                    {"    std::string goal = "}
                    <span className="text-[#9EE6CF]">
                      &quot;Software Engineering Internship&quot;
                    </span>
                    {";\n"}
                    {"    std::string location = "}
                    <span className="text-[#9EE6CF]">&quot;Ghaziabad, India&quot;</span>
                    {";\n"}
                    {"    std::string highlight = "}
                    <span className="text-[#9EE6CF]">
                      &quot;Global Runner-Up, TechnoXian 8.0 World Robotics Championship&quot;
                    </span>
                    {";\n};"}
                  </code>
                </pre>
                <div className="mt-6 flex items-center justify-between border-t border-[#1D2130] pt-4 text-xs text-[#8E96A8]">
                  <span>Sourced directly from repository README.md</span>
                  <span className="font-mono tabular-nums">C++17 · 7 lines</span>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#1E2230] bg-[#1E2230] sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_METRICS.map((item) => (
            <div key={item.value} className="bg-[#0D0F15] p-6">
              <div className="font-display text-xl font-bold tracking-tight text-[#F9FAFB] tabular-nums">
                {item.value}
              </div>
              <p className="mt-1.5 text-sm leading-snug text-[#9CA3AF]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
