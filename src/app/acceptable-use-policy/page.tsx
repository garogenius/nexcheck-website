import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert, AlertOctagon } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Acceptable Use Policy — NexCheck Technologies",
  description:
    "Guidelines and prohibited activities governing the usage of NexCheck's verification, banking enquiry, and transaction security services.",
};

export default function AcceptableUsePolicyPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Acceptable Use Policy" }]} />

        {/* Legal Review Disclaimer */}
        <div className="mb-8 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
          <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong className="font-semibold block mb-0.5">DRAFT POLICY — SUBJECT TO FORMAL REGULATORY REVIEW</strong>
            This Acceptable Use Policy establishes the compliance baseline for all organizations integrating NexCheck.
          </div>
        </div>

        <header className="mb-12 border-b border-slate-200 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-3">
            <AlertOctagon className="w-3.5 h-3.5" />
            <span>Platform Compliance Rules</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mb-2">
            Acceptable Use Policy (AUP)
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: November 30, 2026 • Effective Date: January 1, 2027
          </p>
        </header>

        <div className="space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">1. Purpose &amp; Scope</h2>
            <p>
              NexCheck is designed to protect financial systems and legitimate commercial interactions. To preserve the legal integrity and regulatory compliance of our ecosystem, all Clients and developers must strictly adhere to these Acceptable Use rules.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">2. Strictly Prohibited Activities</h2>
            <p>You may not use NexCheck services to:</p>
            <ul className="list-disc pl-5 space-y-2 text-slate-600 text-sm">
              <li><strong>Unauthorized Surveillance &amp; Stalking:</strong> Query government registries or bank account records without valid business purpose and documented customer consent.</li>
              <li><strong>Synthetic Identity Generation:</strong> Test, probe, or reverse-engineer our biometric neural models to discover bypass vulnerabilities for synthetic or deepfake media.</li>
              <li><strong>Card Testing &amp; Account Fishing:</strong> Transmit automated high-frequency Name Enquiry queries to discover valid account numbers without legitimate transfer intent.</li>
              <li><strong>Sanctions Evasion &amp; Terrorism Financing:</strong> Facilitate transactions involving sanctioned individuals, entities, or jurisdictions listed by the CBN, OFAC, UN, or FATF.</li>
              <li><strong>Denial of Service (DoS):</strong> Intentionally flood edge gateways or bypass rate limiting mechanisms through distributed IP spoofing.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">3. Audit &amp; Investigation Rights</h2>
            <p>
              NexCheck monitors query patterns for anomalous velocity and abuse. Where suspicious activity is flagged by our risk engines, NexCheck reserves the right to immediately suspend API keys and request documentation of legitimate customer authorization.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">4. Reporting Abuse &amp; Contact</h2>
            <p>
              To report violations of this policy or suspected credential abuse, contact our compliance team immediately at <code className="text-blue-600">compliance@nexcheck.com</code>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
