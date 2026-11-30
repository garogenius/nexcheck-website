import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  History,
  GitCommit,
  CheckCircle2,
  ShieldCheck,
  Zap,
  ArrowRight,
  Tag,
} from "lucide-react";
import { CHANGELOG_RELEASES, ChangelogRelease } from "@/data/developers";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DocSidebar } from "@/components/DocSidebar";

export const metadata: Metadata = {
  title: "API Changelog — NexCheck Platform Updates",
  description:
    "Review historical releases, biometric model upgrades, banking switch directory syncs, and SDK version changes.",
};

export default function ChangelogPage() {
  const getBadgeStyle = (badge: ChangelogRelease["badge"]) => {
    switch (badge) {
      case "Major":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "Minor":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Patch":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
    }
  };

  const getTagColor = (type: string) => {
    switch (type) {
      case "Feature":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Improvement":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Security":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Fix":
        return "bg-slate-100 text-slate-700 border-slate-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Developers", href: "/developers" },
            { label: "API Changelog" },
          ]}
        />

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Navigation Sidebar */}
          <DocSidebar />

          {/* Main Content Area */}
          <main className="flex-1 w-full space-y-10">
            {/* Header Box */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-3">
                <History className="w-3.5 h-3.5" />
                <span>Version History &amp; Release Notes</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mb-2">
                API &amp; Platform Changelog
              </h1>
              <p className="text-sm text-slate-600">
                Track backward-compatible enhancements, security hardening, and protocol upgrades.
              </p>
            </div>

            {/* Releases Timeline */}
            <div className="space-y-8">
              {CHANGELOG_RELEASES.map((rel) => (
                <article
                  key={rel.version}
                  className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xl sm:text-2xl font-extrabold text-[#10234A]">
                        {rel.version}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border ${getBadgeStyle(
                          rel.badge
                        )}`}
                      >
                        {rel.badge} Release
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 font-medium">Released {rel.date}</div>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed font-medium">
                    {rel.summary}
                  </p>

                  <div className="space-y-3 pt-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Changes in this release:
                    </div>
                    <ul className="space-y-2.5">
                      {rel.changes.map((ch, cIdx) => (
                        <li key={cIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-600">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase shrink-0 mt-0.5 border ${getTagColor(
                              ch.type
                            )}`}
                          >
                            {ch.type}
                          </span>
                          <span>{ch.description}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
