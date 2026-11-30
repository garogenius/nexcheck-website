import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert, FileText } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms of Service — NexCheck Technologies",
  description:
    "Standard terms governing the use of NexCheck's identity verification, banking directory, and transaction security APIs.",
};

export default function TermsOfServicePage() {
  const sections = [
    { id: "acceptance", title: "1. Acceptance of Terms" },
    { id: "eligibility", title: "2. Eligibility & Account Verification (KYB)" },
    { id: "api-usage", title: "3. API Licensing, Keys & Rate Limits" },
    { id: "sandbox", title: "4. Sandbox & Testing Environment Rules" },
    { id: "sla", title: "5. Service Level Agreement (SLA) & Uptime" },
    { id: "fees", title: "6. Billing, Fees & Taxes" },
    { id: "confidentiality", title: "7. Confidentiality & Intellectual Property" },
    { id: "liability", title: "8. Limitation of Liability & Indemnity" },
    { id: "governing-law", title: "9. Governing Law & Dispute Resolution" },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Terms of Service" }]} />

        {/* Legal Review Disclaimer */}
        <div className="mb-8 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
          <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong className="font-semibold block mb-0.5">DRAFT TERMS — SUBJECT TO FORMAL LEGAL REVIEW</strong>
            These terms represent the draft commercial agreement structure for NexCheck platform services. Final production contracts supersede this public draft.
          </div>
        </div>

        <header className="mb-12 border-b border-slate-200 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-3">
            <FileText className="w-3.5 h-3.5" />
            <span>Commercial Agreement</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mb-2">
            NexCheck Terms of Service
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: November 30, 2026 • Effective Date: January 1, 2027
          </p>
        </header>

        {/* Table of Contents Bar */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs mb-12">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            Table of Contents
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-[#155EEF]">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="hover:underline py-0.5">
                {s.title}
              </a>
            ))}
          </div>
        </div>

        {/* Content Body */}
        <div className="space-y-12 text-slate-700 leading-relaxed text-sm sm:text-base">
          <section id="acceptance" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">1. Acceptance of Terms</h2>
            <p>
              By registering for, accessing, or integrating NexCheck software development kits (SDKs), application programming interfaces (APIs), or testing environments, you agree to be bound by these Terms of Service between NexCheck Technologies Limited and your organization.
            </p>
          </section>

          <section id="eligibility" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">2. Eligibility &amp; Account Verification (KYB)</h2>
            <p>
              NexCheck services are intended exclusively for legitimate commercial entities, licensed financial institutions, and authorized developers. Issuance of live production credentials is conditioned upon completion of satisfactory corporate Know-Your-Business (KYB) verification, sanctions screening, and execution of formal commercial contracts.
            </p>
          </section>

          <section id="api-usage" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">3. API Licensing, Keys &amp; Rate Limits</h2>
            <p>
              NexCheck grants you a non-exclusive, non-transferable, revocable license to access our APIs. You are solely responsible for maintaining the confidentiality of secret keys (nxc_live_...). Storing production secret keys in public or client-side web/mobile bundles is strictly prohibited.
            </p>
          </section>

          <section id="sandbox" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">4. Sandbox &amp; Testing Environment Rules</h2>
            <p>
              The NexCheck Sandbox is provided strictly for integration prototyping, model validation, and load testing. Live real-world personally identifiable information (PII) must not be submitted into the Sandbox environment.
            </p>
          </section>

          <section id="sla" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">5. Service Level Agreement (SLA) &amp; Uptime</h2>
            <p>
              NexCheck targets 99.99% monthly availability for Business and Enterprise plans, excluding scheduled maintenance. Specific SLA credit remedies are outlined in individual Enterprise Master Service Agreements (MSAs).
            </p>
          </section>

          <section id="fees" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">6. Billing, Fees &amp; Taxes</h2>
            <p>
              Platform usage is metered on successful API invocations. Invoices are generated monthly according to your agreed rate card. Failure to settle invoices within thirty (30) days may result in temporary suspension of production API access.
            </p>
          </section>

          <section id="confidentiality" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">7. Confidentiality &amp; Intellectual Property</h2>
            <p>
              All proprietary algorithms, neural model weights, code libraries, trademarks, and documentation are the exclusive intellectual property of NexCheck. Both parties agree to maintain strict confidentiality of non-public technical and commercial data.
            </p>
          </section>

          <section id="liability" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">8. Limitation of Liability &amp; Indemnity</h2>
            <p>
              To the maximum extent permitted by applicable law, NexCheck shall not be liable for indirect, incidental, or consequential damages resulting from upstream banking switch outages or unauthorized merchant credential misuse.
            </p>
          </section>

          <section id="governing-law" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">9. Governing Law &amp; Dispute Resolution</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the Federal Republic of Nigeria. Any disputes arising shall be resolved through binding commercial arbitration in Lagos, Nigeria.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
