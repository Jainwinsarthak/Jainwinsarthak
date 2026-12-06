"use client";

import { useState } from "react";
import { ArrowUp, Check, Copy, ExternalLink } from "lucide-react";
import {
  ACHIEVEMENTS,
  CONTACT_CHANNELS,
  CURRENT_FOCUS,
  PROFILE_SPEC,
} from "@/lib/portfolio-data";

export default function AchievementsContact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_SPEC.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <>
      {/* Achievements & Current Focus */}
      <section className="border-t border-[#1A1E2B] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Achievements Ledger */}
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#A599FF]">
                Verified Credentials
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F9FAFB]">
                Achievements & Certifications
              </h2>

              <div className="mt-8 divide-y divide-[#1D2130] border-t border-b border-[#1D2130]">
                {ACHIEVEMENTS.map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="text-base font-semibold text-[#F3F4F6]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#8E96A8]">
                        {item.issuer} · {item.category}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#A599FF] whitespace-nowrap shrink-0">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Current Focus */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#A599FF]">
                Active Priorities
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F9FAFB]">
                Current Focus
              </h2>

              <div className="mt-8 space-y-6">
                {CURRENT_FOCUS.map((focus) => (
                  <div
                    key={focus.index}
                    className="rounded-xl border border-[#1E2331] bg-[#0D1017] p-5"
                  >
                    <div className="font-display text-base font-semibold text-[#F9FAFB]">
                      {focus.index}. {focus.title}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                      {focus.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="border-t border-[#1A1E2B] py-20 lg:py-24 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="rounded-2xl border border-[#1E2331] bg-[#0D1017] p-8 sm:p-10 lg:p-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#A599FF]">
                  Software Engineering Internships
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl text-balance">
                  Let&apos;s build something reliable together.
                </h2>
                <p className="mt-3 text-base text-[#9CA3AF]">
                  Available for software engineering internships, systems programming
                  collaborations, and robotics projects.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE_SPEC.email}`}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#7B68EE] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6A56E0] whitespace-nowrap shrink-0"
                >
                  Send Email
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#282E40] bg-[#121622] px-4 py-2.5 text-sm font-medium text-[#E5E7EB] transition-colors hover:border-[#3D465E] hover:text-white whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-[#A599FF]" />
                      Email Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#1D2130] pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {CONTACT_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target={channel.id === "email" ? undefined : "_blank"}
                  rel={channel.id === "email" ? undefined : "noopener noreferrer"}
                  className="group flex flex-col justify-between rounded-xl border border-[#1E2331] bg-[#0A0C12] p-4 transition-colors hover:border-[#343C54]"
                >
                  <div className="flex items-center justify-between text-xs text-[#8E96A8]">
                    <span>{channel.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 transition-colors group-hover:text-[#A599FF]" />
                  </div>
                  <div className="mt-3 truncate font-mono text-xs text-[#E5E7EB] group-hover:text-white">
                    {channel.value}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#161924] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-[#8E96A8] sm:flex-row lg:px-8">
          <p>
            Sarthak Jain · Built with precision. Validated under pressure. Open to
            opportunities.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium text-[#A1A8B8] transition-colors hover:text-white whitespace-nowrap shrink-0"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </>
  );
}
