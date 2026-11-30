import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert, FileText, ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy — NexCheck Technologies",
  description:
    "NexCheck's privacy and data protection principles compliant with the Nigeria Data Protection Act (NDPA/NDPR) and international standards.",
};

export default function PrivacyPolicyPage() {
  const sections = [
    { id: "overview", title: "1. Overview & Data Controller Status" },
    { id: "data-collection", title: "2. Categories of Information Processed" },
    { id: "processing-purposes", title: "3. Legal Basis & Purposes of Processing" },
    { id: "biometrics", title: "4. Biometric Data & Zero-Knowledge Architecture" },
    { id: "sharing-transfers", title: "5. Information Sharing & Cross-Border Transfers" },
    { id: "retention", title: "6. Data Retention & Cryptographic Disposal" },
    { id: "data-rights", title: "7. Your Data Subject Rights (NDPA / GDPR)" },
    { id: "contact", title: "8. Data Protection Officer (DPO) Contact" },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />

        {/* Legal Review Disclaimer */}
        <div className="mb-8 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
          <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong className="font-semibold block mb-0.5">DRAFT POLICY — SUBJECT TO FORMAL REGULATORY &amp; LEGAL REVIEW</strong>
            This document outlines NexCheck's prospective data protection principles. It does not constitute formal legal counsel and will be updated upon final institutional review.
          </div>
        </div>

        <header className="mb-12 border-b border-slate-200 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-3">
            <FileText className="w-3.5 h-3.5" />
            <span>Data Protection Framework</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mb-2">
            NexCheck Privacy Policy
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: November 30, 2026 • Effective Date: January 1, 2027
          </p>
        </header>

        {/* Table of Contents Bar */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs mb-12">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            Contents of this Document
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
          <section id="overview" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">1. Overview &amp; Data Controller Status</h2>
            <p>
              NexCheck Technologies Limited ("NexCheck", "we", "us", or "our") provides verification, fraud detection, and banking intelligence infrastructure to authorized financial institutions, fintech platforms, and corporate partners ("Clients").
            </p>
            <p>
              When a Client integrates our SDKs or APIs to verify a customer, NexCheck operates primarily as a <strong>Data Processor</strong> on behalf of that Client (the Data Controller), in strict accordance with the Nigeria Data Protection Act 2023 (NDPA), the NDPR, and international best practice.
            </p>
          </section>

          <section id="data-collection" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">2. Categories of Information Processed</h2>
            <p>Depending on the specific services requested by our Client, we may process:</p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600 text-sm">
              <li><strong>Government Identity Attributes:</strong> National Identity Numbers (NIN), BVN verification tokens, passport numbers, driver's licenses, and dates of birth.</li>
              <li><strong>Biometric Facial Landmarks:</strong> 3D depth maps and mathematical vector embeddings generated during camera liveness checks.</li>
              <li><strong>Banking Routing Records:</strong> NUBAN account numbers, official legal beneficiary names returned by interbank switches, and account status indicators.</li>
              <li><strong>Device &amp; Telemetry Metadata:</strong> Device hardware hashes, IP addresses, OS versions, and behavioral interaction timestamps.</li>
            </ul>
          </section>

          <section id="processing-purposes" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">3. Legal Basis &amp; Purposes of Processing</h2>
            <p>
              NexCheck processes personal data strictly under valid legal bases: (a) Fulfillment of statutory and anti-money laundering (AML/CFT) legal obligations imposed on financial institutions; (b) Legitimate interests in preventing digital fraud, synthetic identity creation, and duplicate financial debits; and (c) Explicit customer consent obtained by our Clients during account onboarding.
            </p>
          </section>

          <section id="biometrics" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">4. Biometric Data &amp; Zero-Knowledge Architecture</h2>
            <p>
              We implement zero-knowledge engineering principles. Raw biometric video and high-resolution facial imagery are converted into encrypted vector embeddings inside hardware-isolated secure enclaves. NexCheck does not permanently store raw unencrypted biometric video files once liveness and face-match evaluations are finalized.
            </p>
          </section>

          <section id="sharing-transfers" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">5. Information Sharing &amp; Cross-Border Transfers</h2>
            <p>
              We do not sell personal data. Information is shared strictly with: (a) Official civil registries and licensed interbank switching operators for identity verification; and (b) Zero-trust infrastructure hosting providers under strict contractual confidentiality and data sovereignty agreements complying with the NDPA.
            </p>
          </section>

          <section id="retention" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">6. Data Retention &amp; Cryptographic Disposal</h2>
            <p>
              Identity verification audit logs and cryptographic hashes are preserved for the statutory retention periods mandated by banking regulators (typically five years for AML compliance records). Upon expiration of mandatory retention periods, records are cryptographically wiped.
            </p>
          </section>

          <section id="data-rights" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">7. Your Data Subject Rights (NDPA / GDPR)</h2>
            <p>
              Under applicable data protection laws, individuals have the right to request access, rectification, objection, and erasure of their personal data. Because NexCheck processes data primarily on behalf of our Clients, we coordinate requests through the originating financial institution.
            </p>
          </section>

          <section id="contact" className="scroll-mt-28 space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">8. Data Protection Officer (DPO) Contact</h2>
            <p>
              To exercise data protection rights or report privacy concerns, contact our Data Protection Office at:
            </p>
            <div className="p-4 rounded-xl bg-slate-100 font-mono text-xs text-slate-800">
              Email: privacy@nexcheck.com • dpo@nexcheck.com<br />
              NexCheck Technologies Limited — Data Protection Office
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
