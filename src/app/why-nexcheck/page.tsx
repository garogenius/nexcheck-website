import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Zap,
  Lock,
  Cpu,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Server,
  Layers,
  Sparkles,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Why NexCheck — Built for Trust. Designed for Scale.",
  description:
    "Discover why leading financial institutions and fast-growing fintechs choose NexCheck for mission-critical identity verification and transaction security.",
};

export default function WhyNexCheckPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Why NexCheck" }]} />

        {/* Hero Section */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Value Proposition &amp; Architectural Philosophy</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#10234A] tracking-tight leading-tight mb-6">
            Why NexCheck Exists: The Foundation of Modern Financial Trust
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            In digital banking, trust is not an abstract brand promise—it is a mathematical guarantee.
            NexCheck was created to solve the fundamental friction between rapid customer growth and relentless
            financial crime.
          </p>
        </div>

        {/* The Fundamental Business Challenges */}
        <section className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Industry Realities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-4">
              The Challenges We Set Out to Solve
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Modern digital financial platforms face a convergence of operational and security bottlenecks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
                01
              </div>
              <h3 className="text-xl font-bold text-[#10234A]">High Onboarding Drop-Off</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Legacy KYC verification taking 24 to 48 hours causes up to 45% of potential digital bank customers to abandon onboarding mid-funnel, inflating customer acquisition costs.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                02
              </div>
              <h3 className="text-xl font-bold text-[#10234A]">Synthetic Identity Syndicates</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Criminal networks combine stolen government IDs with AI-generated synthetic selfies to pass traditional OCR filters, establishing ghost accounts that bust out months later.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                03
              </div>
              <h3 className="text-xl font-bold text-[#10234A]">Network Timeout Double Charges</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Flaky mobile connections trigger payment timeouts, causing panicked users to retry transfers and triggering twin debits that generate costly customer support tickets and reconciliation chaos.
              </p>
            </div>
          </div>
        </section>

        {/* Key Differentiators Matrix */}
        <section className="mb-24 bg-white rounded-3xl p-8 sm:p-14 border border-slate-200/90 shadow-sm">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Competitive Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-4">
              What Sets NexCheck Apart
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              We engineer our systems around five institutional principles that generic SaaS identity providers cannot match.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-[#F5F8FF] border border-blue-100 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#10234A]">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Zero-Knowledge Biometric Enclaves</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-7">
                We never store raw unencrypted biometric imagery. High-dimension facial vectors are cryptographically salted and evaluated in hardware-isolated microVMs.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F5F8FF] border border-blue-100 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#10234A]">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Managed Edge Idempotency</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-7">
                Zero custom database lock tables required. Attach our idempotency header and our distributed consensus layer guarantees exactly-once payment processing.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F5F8FF] border border-blue-100 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#10234A]">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>100% NIP Switch Directory Coverage</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-7">
                Every commercial bank, payment service bank, mortgage institution, and licensed microfinance bank in Nigeria is cataloged and monitored in real time.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F5F8FF] border border-blue-100 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#10234A]">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Ed25519 Hardware Signature Binding</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-7">
                Transaction payloads are signed directly inside iOS and Android secure chips, rendering stolen SMS OTPs completely useless to unauthorized devices.
              </p>
            </div>
          </div>
        </section>

        {/* Security & Reliability Principles */}
        <section className="mb-24 bg-[#071322] text-white rounded-3xl p-8 sm:p-14 border border-slate-800 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
                System Philosophy
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Architectural Resilience by Design
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Financial infrastructure cannot afford downtime. NexCheck’s active-active deployment spans redundant datacenters with automated multi-switch failovers so your payment and verification flows never stall.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <Server className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Sub-50ms distributed cache response with geographic replication</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>99.99% system availability backed by financially penalized SLAs</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <Cpu className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Autonomous circuit breaking during upstream interbank switch degradation</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-[#0A1A2E] border border-slate-800">
                <div className="text-3xl font-extrabold text-cyan-400">&lt; 2.8s</div>
                <div className="text-xs text-slate-400 mt-2 font-medium">Median KYC Verification Turnaround</div>
              </div>
              <div className="p-6 rounded-2xl bg-[#0A1A2E] border border-slate-800">
                <div className="text-3xl font-extrabold text-emerald-400">0</div>
                <div className="text-xs text-slate-400 mt-2 font-medium">Duplicate Debits Permitted Under Lock</div>
              </div>
              <div className="p-6 rounded-2xl bg-[#0A1A2E] border border-slate-800">
                <div className="text-3xl font-extrabold text-blue-400">142ms</div>
                <div className="text-xs text-slate-400 mt-2 font-medium">Median Account Name Enquiry Resolution</div>
              </div>
              <div className="p-6 rounded-2xl bg-[#0A1A2E] border border-slate-800">
                <div className="text-3xl font-extrabold text-indigo-400">100%</div>
                <div className="text-xs text-slate-400 mt-2 font-medium">Licensed Financial Institutions Covered</div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <CtaBanner
          headline="Experience the NexCheck Advantage"
          subtext="Join financial innovators who scale faster with institutional-grade verification and transaction security."
        />
      </div>
    </div>
  );
}
