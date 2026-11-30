import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Landmark,
  Building,
  Zap,
  CreditCard,
  DollarSign,
  Shield,
  Briefcase,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
} from "lucide-react";
import { INDUSTRIES_DATA, IndustryDetail } from "@/data/industries";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Industries Served — NexCheck Platform",
  description:
    "Tailored identity verification, fraud prevention, and transaction security architectures for commercial banks, MFBs, fintechs, and digital enterprises.",
};

const ICON_MAP: Record<string, React.ElementType> = {
  Landmark,
  Building,
  Zap,
  CreditCard,
  DollarSign,
  Shield,
  Briefcase,
  ShoppingBag,
};

export default function IndustriesPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Industries" }]} />

        {/* Hero Section */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Sector-Specific Financial Architecture</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#10234A] tracking-tight leading-tight mb-6">
            Institutional Trust Tailored for Every Sector
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            From tier-1 commercial banking vaults to hyper-growth digital lenders and e-commerce platforms,
            NexCheck configures custom compliance models, switch routing, and biometric thresholds tailored
            to your industry risk profile.
          </p>
        </div>

        {/* Industry Quick Nav Pills */}
        <div className="flex flex-wrap gap-2 mb-16 pb-6 border-b border-slate-200">
          {INDUSTRIES_DATA.map((ind) => (
            <a
              key={ind.id}
              href={`#${ind.id}`}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white text-slate-700 hover:text-[#155EEF] hover:bg-blue-50 border border-slate-200 transition-colors"
            >
              {ind.name}
            </a>
          ))}
        </div>

        {/* 8 Detailed Industry Sections */}
        <div className="space-y-20 mb-24">
          {INDUSTRIES_DATA.map((ind, idx) => {
            const IconComp = ICON_MAP[ind.iconName] || Landmark;
            const isReversed = idx % 2 === 1;

            return (
              <section
                key={ind.id}
                id={ind.id}
                className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-sm scroll-mt-24"
              >
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-slate-100 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#F5F8FF] text-[#155EEF] flex items-center justify-center border border-blue-100 shrink-0">
                      <IconComp className="w-7 h-7" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#155EEF]">
                        Industry Vertical 0{idx + 1}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-[#10234A] mt-0.5">
                        {ind.name}
                      </h2>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F5F8FF] border border-blue-100 text-left lg:text-right">
                    <div className="text-2xl font-extrabold text-[#155EEF]">{ind.stats.value}</div>
                    <div className="text-xs text-slate-500 font-medium">{ind.stats.label}</div>
                  </div>
                </div>

                <p className="text-base text-slate-600 leading-relaxed mb-8 max-w-4xl">
                  {ind.description}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                  {/* Challenges Column */}
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-rose-600 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" />
                      <span>Primary Challenges</span>
                    </div>
                    <ul className="space-y-2 text-xs text-slate-600">
                      {ind.challenges.map((c, cIdx) => (
                        <li key={cIdx} className="flex items-start gap-2">
                          <span className="text-rose-500 font-bold">•</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Solutions Column */}
                  <div className="p-6 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
                      <Layers className="w-4 h-4" />
                      <span>NexCheck Applications</span>
                    </div>
                    <ul className="space-y-2 text-xs text-slate-700">
                      {ind.solutions.map((s, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits Column */}
                  <div className="p-6 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Measurable Impact</span>
                    </div>
                    <ul className="space-y-2 text-xs text-slate-700">
                      {ind.keyBenefits.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">Recommended Modules:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {ind.relatedSolutions.map((r) => (
                        <Link
                          key={r}
                          href={`/solutions/${r}`}
                          className="px-2 py-0.5 rounded bg-slate-100 hover:bg-blue-50 hover:text-blue-600 font-mono text-[11px] text-slate-600 transition-colors"
                        >
                          {r}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/contact?industry=${ind.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#155EEF] hover:text-[#1048C6]"
                  >
                    <span>Request {ind.name} Architecture Brief</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </section>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <CtaBanner
          headline="Discuss Your Industry Compliance Requirements"
          subtext="Schedule an architectural alignment session with our solutions engineering team."
          primaryButtonText="Contact Solutions Team"
          primaryButtonHref="/contact"
        />
      </div>
    </div>
  );
}
