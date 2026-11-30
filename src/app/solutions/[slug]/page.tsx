import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getAssetPath } from "@/lib/assets";
import {
  ShieldCheck,
  AlertTriangle,
  Building2,
  Repeat,
  Lock,
  Activity,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Code2,
  FileCheck2,
  UserCheck,
  Globe,
  Cpu,
  GitFork,
  ShieldAlert,
  Database,
  Zap,
  LockKeyhole,
  FileSpreadsheet,
  History,
  Key,
  Sliders,
  Smartphone,
  Gauge,
  Network,
  BarChart3,
} from "lucide-react";
import { SOLUTIONS_DATA, SolutionDetail } from "@/data/solutions";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CodePreview } from "@/components/CodePreview";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";

const ICON_MAP: Record<string, React.ElementType> = {
  ShieldCheck,
  AlertTriangle,
  Building2,
  Repeat,
  Lock,
  Activity,
  FileCheck2,
  UserCheck,
  Globe,
  Cpu,
  GitFork,
  ShieldAlert,
  Database,
  Zap,
  LockKeyhole,
  FileSpreadsheet,
  History,
  Key,
  Sliders,
  SmartphoneCheck: Smartphone,
  Gauge,
  Network,
  BarChart3,
};

export function generateStaticParams() {
  return Object.keys(SOLUTIONS_DATA).map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = SOLUTIONS_DATA[slug];
  if (!solution) return { title: "Solution Not Found" };

  return {
    title: `${solution.title} — NexCheck Solutions`,
    description: solution.heroDescription,
  };
}

export default async function IndividualSolutionPage({ params }: PageProps) {
  const { slug } = await params;
  const solution = SOLUTIONS_DATA[slug];

  if (!solution) {
    notFound();
  }

  const MainIcon = ICON_MAP[solution.iconName] || ShieldCheck;

  // Convert solution FAQs to FaqItem format for FaqAccordion
  const faqItems = solution.faqs.map((f, idx) => ({
    id: `${solution.slug}-faq-${idx}`,
    category: "Identity & KYC" as const,
    question: f.question,
    answer: f.answer,
  }));

  // Format code snippets for CodePreview
  const codeSnippets = solution.integrationInfo.languageSnippets.map((s) => ({
    language: s.lang,
    code: s.code,
  }));

  const relatedSolutions = solution.relatedSolutions
    .map((rSlug) => SOLUTIONS_DATA[rSlug])
    .filter(Boolean);

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Solutions", href: "/solutions" },
            { label: solution.shortTitle },
          ]}
        />

        {/* 1. HERO SECTION */}
        <div className="mb-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-4">
              <MainIcon className="w-4 h-4" />
              <span>{solution.badge}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#10234A] tracking-tight leading-tight mb-6">
              {solution.heroHeadline}
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-8">
              {solution.heroDescription}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href={`/contact?solution=${solution.slug}`}
                className="px-6 py-3.5 rounded-xl bg-[#155EEF] hover:bg-[#1048C6] text-white text-sm font-semibold transition-all shadow-md shadow-blue-500/25 flex items-center gap-2"
              >
                <span>Request Solution Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/developers/documentation"
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold border border-slate-200 transition-colors shadow-xs"
              >
                <span>API Reference</span>
              </Link>
            </div>
          </div>

          {/* Key Stats Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 bg-white rounded-3xl border border-slate-200/90 shadow-sm">
            {solution.stats.map((st, idx) => (
              <div key={idx} className="p-3">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#10234A] tracking-tight">
                  {st.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1">{st.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. OVERVIEW & CAPABILITIES */}
        <section className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Technical Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-4">
              Engineered for Highest Precision
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {solution.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {solution.keyCapabilities.map((cap, cIdx) => {
              const CapIcon = ICON_MAP[cap.iconName] || ShieldCheck;
              return (
                <div
                  key={cIdx}
                  className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#155EEF] flex items-center justify-center mb-5">
                      <CapIcon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-[#10234A] mb-3">{cap.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">
                      {cap.description}
                    </p>
                  </div>
                  <ul className="space-y-2 pt-4 border-t border-slate-100 text-xs text-slate-600">
                    {cap.bulletPoints.map((bp, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{bp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. PROBLEMS SOLVED (BEFORE & AFTER) */}
        <section className="mb-24 bg-white rounded-3xl p-8 sm:p-14 border border-slate-200/90 shadow-sm">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Business Transformation
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-4">
              Real Problems Addressed and Eliminated
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              See how NexCheck replaces fragile legacy manual processes with automated, fault-tolerant infrastructure.
            </p>
          </div>

          <div className="space-y-6">
            {solution.problemsSolved.map((item, pIdx) => (
              <div
                key={pIdx}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 rounded-2xl bg-[#F5F8FF] border border-blue-100 items-center"
              >
                <div className="md:col-span-4 space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                    The Challenge
                  </span>
                  <div className="text-sm font-semibold text-slate-800 pt-1">{item.problem}</div>
                </div>

                <div className="md:col-span-4 space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                    NexCheck Solution
                  </span>
                  <div className="text-sm text-slate-700 pt-1">{item.nexcheckSolution}</div>
                </div>

                <div className="md:col-span-4 space-y-1 bg-white p-4 rounded-xl border border-slate-200/80">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                    Verified Business Impact
                  </span>
                  <div className="text-sm font-bold text-[#10234A] pt-0.5">{item.impact}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* VISUAL PRODUCT ILLUSTRATION */}
        {solution.illustrationImage && (
          <section className="mb-24">
            <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200/90 shadow-xl overflow-hidden">
              <div className="flex items-center justify-between pb-3 px-2 border-b border-slate-100 text-xs text-slate-500 font-mono">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>NexCheck Operations Telemetry Preview • {solution.shortTitle}</span>
                </span>
                <span className="hidden sm:inline-block text-[11px] bg-slate-100 px-2.5 py-0.5 rounded text-slate-600 font-sans font-medium">
                  High-Assurance Architecture
                </span>
              </div>
              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mt-3 bg-slate-900 border border-slate-800">
                <Image
                  src={getAssetPath(solution.illustrationImage)}
                  alt={`${solution.shortTitle} System Architecture Visualization`}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </section>
        )}

        {/* 4. HOW IT WORKS WORKFLOW */}
        <section className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Execution Pipeline
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-4">
              How the Solution Works Under the Hood
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Step-by-step lifecycle from client payload capture to cryptographic result dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {solution.howItWorksSteps.map((step) => (
              <div
                key={step.step}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center text-sm mb-4">
                    0{step.step}
                  </div>
                  <h3 className="text-lg font-bold text-[#10234A] mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {step.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 text-xs font-mono text-slate-500 bg-slate-50 p-2.5 rounded-lg">
                  {step.technicalDetails}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. INDUSTRY USE CASES */}
        <section className="mb-24 bg-[#071322] text-white rounded-3xl p-8 sm:p-14 border border-slate-800 shadow-2xl">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 bg-blue-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
              Deployment Matrix
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-3 mb-4">
              Target Industry Implementations
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Tested across diverse regulatory regimes and transactional environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solution.industryUseCases.map((uc, uIdx) => (
              <div
                key={uIdx}
                className="bg-[#0A1A2E] rounded-2xl p-6 border border-slate-800 space-y-3"
              >
                <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
                  {uc.industry}
                </div>
                <h4 className="text-base font-bold text-white">{uc.useCase}</h4>
                <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-800">
                  <strong className="text-emerald-400">Institutional Benefit:</strong> {uc.benefit}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. INTEGRATION INFO & CODE PREVIEW */}
        <section className="mb-24">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Developer Quickstart
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-2">
              Simple REST Integration
            </h2>
            <p className="text-sm text-slate-600">
              Endpoint: <code className="px-2 py-0.5 rounded bg-slate-200 text-slate-800 font-mono text-xs">{solution.integrationInfo.method} {solution.integrationInfo.sampleEndpoint}</code>
            </p>
          </div>

          <CodePreview
            snippets={codeSnippets}
            title={`${solution.shortTitle} API Reference`}
            badge="Production Spec"
          />
        </section>

        {/* 7. RELATED SOLUTIONS */}
        {relatedSolutions.length > 0 && (
          <section className="mb-24">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-[#10234A]">Related Solutions</h3>
                <p className="text-sm text-slate-500 mt-1">Combine capabilities for full transaction defense.</p>
              </div>
              <Link
                href="/solutions"
                className="text-sm font-semibold text-[#155EEF] hover:text-[#1048C6] flex items-center gap-1"
              >
                View all solutions &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedSolutions.map((rSol) => {
                const RelIcon = ICON_MAP[rSol.iconName] || ShieldCheck;
                return (
                  <Link
                    key={rSol.slug}
                    href={`/solutions/${rSol.slug}`}
                    className="group bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-lg transition-all hover:border-blue-200"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#155EEF] group-hover:bg-[#155EEF] group-hover:text-white transition-colors flex items-center justify-center mb-4">
                      <RelIcon className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-bold text-[#10234A] group-hover:text-[#155EEF] transition-colors mb-2">
                      {rSol.shortTitle}
                    </h4>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {rSol.tagline}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* 8. SOLUTION FAQS */}
        <section className="mb-24 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#10234A]">
              Frequently Asked Questions
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Common architectural questions regarding {solution.shortTitle}.
            </p>
          </div>

          <FaqAccordion items={faqItems} />
        </section>

        {/* 9. BOTTOM CTA */}
        <CtaBanner
          headline={`Deploy ${solution.shortTitle} with Confidence`}
          subtext={`Get test credentials and access our developer sandbox to integrate ${solution.shortTitle} in minutes.`}
          primaryButtonText="Get Started Free"
          secondaryButtonText="Contact Solutions Team"
          secondaryButtonHref={`/contact?solution=${solution.slug}`}
        />
      </div>
    </div>
  );
}
