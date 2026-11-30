import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAssetPath } from "@/lib/assets";
import {
  ShieldCheck,
  Target,
  Eye,
  HeartHandshake,
  Cpu,
  Lock,
  ArrowRight,
  Layers,
  Sparkles,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "About Us — NexCheck Mission, Vision & Engineering Values",
  description:
    "Learn about NexCheck's mission to power secure digital identities and trusted transactions for the modern digital economy.",
};

export default function AboutPage() {
  const values = [
    {
      title: "Mathematical Integrity Over Hope",
      description:
        "We build cryptographic proofs, distributed consensus, and certified liveness rather than relying on perimeter heuristics or assumption-based defenses.",
      icon: Lock,
    },
    {
      title: "Frictionless Human Experience",
      description:
        "Security that frustrates genuine humans fails. Our models prioritize sub-second latencies and passive validation that never slows legitimate commerce.",
      icon: Sparkles,
    },
    {
      title: "Radical System Transparency",
      description:
        "We provide clear telemetry, honest uptime SLAs, immutable audit logs, and transparent pricing without opaque hidden surcharges.",
      icon: Eye,
    },
    {
      title: "Ecosystem Stewardship",
      description:
        "We protect not just single apps, but the collective integrity of the digital financial ecosystem through collaborative consortium risk intelligence.",
      icon: HeartHandshake,
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "About Us" }]} />

        {/* Hero Section */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Company &amp; Philosophy</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#10234A] tracking-tight leading-tight mb-6">
            Powering Institutional Trust in the Digital Economy
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            NexCheck is a dedicated financial technology infrastructure company. We specialize in automated
            identity intelligence, fraud anomaly prevention, bank directory routing, and transaction security.
          </p>
        </div>

        {/* Mission & Vision Section */}
        <section className="mb-24 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#155EEF] flex items-center justify-center mb-6">
                <Target className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF]">
                Our Mission
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#10234A] mt-2 mb-4">
                Eliminate Financial Impersonation and Transaction Failure
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                To build the world's most resilient identity verification and transaction security rails,
                enabling banks, fintechs, and enterprises to onboard customers instantly and settle payments
                with zero risk of synthetic fraud, double charges, or settlement reversals.
              </p>
            </div>
          </div>

          <div className="bg-[#071B33] text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-slate-800 text-cyan-400 flex items-center justify-center mb-6">
                <Eye className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                Our Vision
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-4">
                A Unified Security Fabric for African and Global Commerce
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                A digital future where every electronic financial interaction is mathematically bound to a verified
                human identity, protected by cryptographic payload integrity, and executed exactly once regardless of
                upstream network disruptions.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Core Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-4">
              The Values That Guide Our Code and Culture
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              We design every API endpoint, model weight, and consensus protocol around strict engineering values.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#155EEF] flex items-center justify-center mb-4">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#10234A] mb-2">{val.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Technology Approach & Product Philosophy */}
        <section className="mb-24 bg-white rounded-3xl p-8 sm:p-14 border border-slate-200/90 shadow-sm">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Engineering Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-4">
              Our Technology Approach
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              We reject monolithic, opaque risk black-boxes in favor of modular, verifiable pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-[#F5F8FF] border border-blue-100 space-y-3">
              <h4 className="text-base font-bold text-[#10234A]">Edge Consensus Locking</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Our distributed idempotency engine sits at the CDN edge, intercepting twin requests before compute cycles or database locks are consumed downstream.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F5F8FF] border border-blue-100 space-y-3">
              <h4 className="text-base font-bold text-[#10234A]">Multi-Rail Switch Redundancy</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Rather than bottlenecking on a single national switch rail, NexCheck monitors and routes across primary and backup switching pipelines with millisecond health probes.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F5F8FF] border border-blue-100 space-y-3">
              <h4 className="text-base font-bold text-[#10234A]">Data Sovereignty First</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Customer identity records are processed within local data centers conforming strictly to NDPR mandates, ensuring sovereign compliance for regulated financial institutions.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-lg">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={getAssetPath("/images/bank-directory-mesh.jpg")}
                alt="NexCheck Distributed Banking Architecture"
                fill
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <CtaBanner
          headline="Partner with NexCheck"
          subtext="Join the modern financial institutions building on resilient, institutional-grade transaction security."
        />
      </div>
    </div>
  );
}
