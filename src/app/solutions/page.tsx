import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  AlertTriangle,
  Building2,
  Repeat,
  Lock,
  Activity,
  ArrowRight,
  CheckCircle2,
  Layers,
  Zap,
} from "lucide-react";
import { SOLUTIONS_DATA } from "@/data/solutions";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Solutions Overview — NexCheck Platform",
  description:
    "Explore NexCheck's institutional solutions: automated identity verification, AI fraud detection, bank directory enquiry, idempotency-as-a-service, and transaction security.",
};

const ICON_MAP: Record<string, React.ElementType> = {
  ShieldCheck,
  AlertTriangle,
  Building2,
  Repeat,
  Lock,
  Activity,
};

export default function SolutionsOverviewPage() {
  const solutions = Object.values(SOLUTIONS_DATA);

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Solutions" }]} />

        {/* Hero Section */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Unified Financial Technology Architecture</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#10234A] tracking-tight leading-tight mb-6">
            Institutional Trust &amp; Transaction Rails Built for Scale
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            NexCheck provides modular yet deeply interconnected infrastructure for modern financial institutions.
            Whether you require automated biometric onboarding or guaranteed duplicate transaction elimination,
            our platform guarantees sub-second execution with institutional compliance.
          </p>
        </div>

        {/* Six Detailed Solution Sections */}
        <div className="space-y-16 mb-24">
          {solutions.map((sol, index) => {
            const IconComp = ICON_MAP[sol.iconName] || ShieldCheck;
            const isReversed = index % 2 === 1;

            return (
              <div
                key={sol.slug}
                id={sol.slug}
                className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center ${isReversed ? "lg:flex-row-reverse" : ""}`}>
                  {/* Left Column: Solution Narrative */}
                  <div className={`lg:col-span-7 space-y-5 ${isReversed ? "lg:order-2" : ""}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#155EEF] flex items-center justify-center">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                          {sol.badge}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#10234A] mt-1">
                          {sol.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-base text-slate-600 leading-relaxed">
                      {sol.heroDescription}
                    </p>

                    {/* Main Capabilities Bullet Points */}
                    <div className="space-y-2.5 pt-2">
                      {sol.keyCapabilities.map((cap, cIdx) => (
                        <div key={cIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                          <div>
                            <span className="text-sm font-semibold text-[#10234A]">{cap.title}: </span>
                            <span className="text-sm text-slate-600">{cap.description}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Action link */}
                    <div className="pt-4 flex flex-wrap gap-4 items-center">
                      <Link
                        href={`/solutions/${sol.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#155EEF] hover:bg-[#1048C6] text-white text-sm font-semibold transition-colors shadow-sm shadow-blue-500/20"
                      >
                        <span>Deep-Dive Solution Architecture</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/contact?solution=${sol.slug}`}
                        className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
                      >
                        Request Technical Demo &rarr;
                      </Link>
                    </div>
                  </div>

                  {/* Right Column: Key Metrics & Technical Box */}
                  <div className={`lg:col-span-5 ${isReversed ? "lg:order-1" : ""}`}>
                    <div className="rounded-2xl bg-[#071322] text-white p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
                      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                        <span className="text-xs font-mono text-cyan-400">BENCHMARK METRICS</span>
                        <span className="text-xs text-slate-400">Production SLA</span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        {sol.stats.map((st, sIdx) => (
                          <div key={sIdx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                            <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                              {st.value}
                            </div>
                            <div className="text-[11px] text-slate-400 mt-1 leading-snug">
                              {st.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-slate-800 text-xs text-slate-400 space-y-2">
                        <div className="flex items-center justify-between">
                          <span>Primary API Endpoint:</span>
                          <span className="font-mono text-cyan-300 truncate max-w-[190px]">
                            {sol.integrationInfo.sampleEndpoint.replace("https://api.nexcheck.com", "")}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>HTTP Method:</span>
                          <span className="font-mono text-emerald-400 font-bold">
                            {sol.integrationInfo.method}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <CtaBanner
          headline="Transform Your Transaction Architecture"
          subtext="Deploy NexCheck's battle-tested verification, fraud prevention, and idempotency pipelines with zero disruption to your existing stack."
        />
      </div>
    </div>
  );
}
