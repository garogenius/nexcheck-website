"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Layers,
  BookOpen,
  Clock,
  ArrowRight,
  Code2,
  CheckCircle2,
  Terminal,
} from "lucide-react";
import { DEVELOPER_GUIDES, DeveloperGuide } from "@/data/developers";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DocSidebar } from "@/components/DocSidebar";
import { CodePreview } from "@/components/CodePreview";

export default function IntegrationGuidesPage() {
  const [selectedGuideSlug, setSelectedGuideSlug] = useState<string>(
    DEVELOPER_GUIDES[0].slug
  );

  const activeGuide =
    DEVELOPER_GUIDES.find((g) => g.slug === selectedGuideSlug) ||
    DEVELOPER_GUIDES[0];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Developers", href: "/developers" },
            { label: "Integration Guides" },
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
                <Layers className="w-3.5 h-3.5" />
                <span>Tutorials &amp; Implementation Walkthroughs</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mb-2">
                Integration Guides
              </h1>
              <p className="text-sm text-slate-600">
                End-to-end recipes for setting up authentication, idempotency locks, and webhook security.
              </p>
            </div>

            {/* Guides Selection Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {DEVELOPER_GUIDES.map((guide) => (
                <button
                  key={guide.slug}
                  type="button"
                  onClick={() => setSelectedGuideSlug(guide.slug)}
                  className={`text-left p-5 rounded-2xl border transition-all ${
                    selectedGuideSlug === guide.slug
                      ? "bg-blue-50/60 border-blue-400 ring-2 ring-blue-500/20 shadow-sm"
                      : "bg-white border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                    <span className="font-semibold text-[#155EEF]">{guide.category}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {guide.readTime}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#10234A] line-clamp-2 mb-2">
                    {guide.title}
                  </h3>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Difficulty: {guide.difficulty}
                  </div>
                </button>
              ))}
            </div>

            {/* Active Guide Content */}
            <article className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm space-y-8">
              <div className="border-b border-slate-100 pb-6">
                <div className="flex items-center gap-3 text-xs text-slate-400 mb-2">
                  <span className="font-semibold uppercase text-[#155EEF]">{activeGuide.category}</span>
                  <span>•</span>
                  <span>Updated {activeGuide.updatedAt}</span>
                  <span>•</span>
                  <span>{activeGuide.difficulty}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#10234A] mb-3">
                  {activeGuide.title}
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  {activeGuide.description}
                </p>
              </div>

              {/* Steps */}
              <div className="space-y-8">
                {activeGuide.steps.map((step, sIdx) => (
                  <div key={sIdx} className="space-y-3">
                    <h3 className="text-lg font-bold text-[#10234A] flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">
                        {sIdx + 1}
                      </span>
                      <span>{step.title}</span>
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed pl-8">
                      {step.content}
                    </p>

                    {step.codeSnippet && (
                      <div className="pl-8 pt-2">
                        <CodePreview
                          snippets={[
                            {
                              language: step.codeSnippet.language,
                              code: step.codeSnippet.code,
                            },
                          ]}
                          title={`${activeGuide.title} - Step ${sIdx + 1}`}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </article>
          </main>
        </div>
      </div>
    </div>
  );
}
