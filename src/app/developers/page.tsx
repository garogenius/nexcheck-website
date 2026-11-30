import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Code2,
  BookOpen,
  Layers,
  Webhook,
  History,
  Terminal,
  ArrowRight,
  CheckCircle2,
  Lock,
  Zap,
  Cpu,
  ShieldCheck,
  Server,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CodePreview } from "@/components/CodePreview";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Developer Hub — NexCheck APIs & SDKs",
  description:
    "Build with confidence on NexCheck's developer-first identity, banking directory, and idempotency APIs. Explore SDKs, documentation, and sandboxes.",
};

export default function DevelopersOverviewPage() {
  const quickstartSnippets = [
    {
      language: "Node.js",
      code: `import { NexCheck } from '@nexcheck/node-sdk';

const nexcheck = new NexCheck({
  apiKey: process.env.NEXCHECK_SECRET_KEY,
  environment: 'sandbox', // or 'production'
});

// 1. Resolve recipient bank account holder legal name
const bankEnquiry = await nexcheck.banking.nameEnquiry({
  bankCode: '000013',
  accountNumber: '0123456789',
});
console.log('Account Name:', bankEnquiry.accountName);

// 2. Perform automated KYC verification with biometric liveness
const kyc = await nexcheck.verifications.verifyIdentity({
  reference: 'usr_onboard_88291',
  documentType: 'national_id',
  documentNumber: '10293847561',
  country: 'NG',
});
console.log('Verification Status:', kyc.status); // "VERIFIED"`,
    },
    {
      language: "Python",
      code: `import os
from nexcheck import NexCheck

client = NexCheck(
    api_key=os.getenv("NEXCHECK_SECRET_KEY"),
    environment="sandbox"
)

# Execute sub-second account name enquiry
account = client.banking.name_enquiry(
    bank_code="000013",
    account_number="0123456789"
)
print(f"Verified Legal Name: {account.account_name}")
print(f"Account KYC Tier: {account.kyc_level}")`,
    },
    {
      language: "cURL",
      code: `curl -X POST https://api.nexcheck.com/v1/banking/name-enquiry \\
  -H "Authorization: Bearer nxc_test_88192a" \\
  -H "Content-Type: application/json" \\
  -d '{
    "bank_code": "000013",
    "account_number": "0123456789"
  }'`,
    },
  ];

  const devFeatures = [
    {
      title: "Interactive API Documentation",
      description: "Comprehensive parameter references, request body schemas, response objects, and live code generation.",
      href: "/developers/documentation",
      icon: BookOpen,
    },
    {
      title: "Step-by-Step Guides",
      description: "End-to-end integration walkthroughs covering idempotency, webhook signature verification, and mobile SDKs.",
      href: "/developers/guides",
      icon: Layers,
    },
    {
      title: "Cryptographic Webhooks",
      description: "Event-driven asynchronous updates signed with HMAC-SHA256 and timestamps to ensure zero replay risk.",
      href: "/developers/webhooks",
      icon: Webhook,
    },
    {
      title: "API Changelog",
      description: "Track version history, protocol enhancements, new bank directory additions, and SDK releases.",
      href: "/developers/changelog",
      icon: History,
      badge: "v2.4",
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Developers" }]} />

        {/* Hero Section */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>Developer Ecosystem</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#10234A] tracking-tight leading-tight mb-6">
            Build Resilient Financial Rails with Clean, Modern APIs
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            NexCheck provides institutional-grade primitives with developer-first simplicity.
            Built-in idempotency headers, standard REST conventions, official multi-language SDKs,
            and instantaneous sandbox testing.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/developers/documentation"
              className="px-6 py-3.5 rounded-xl bg-[#155EEF] hover:bg-[#1048C6] text-white text-sm font-semibold transition-all shadow-md shadow-blue-500/25 flex items-center gap-2"
            >
              <span>Explore API Documentation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/developers/guides"
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold border border-slate-200 transition-colors shadow-xs"
            >
              <span>View Quickstart Guides</span>
            </Link>
          </div>
        </div>

        {/* Developer Portal Section Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {devFeatures.map((item) => {
            const IconComp = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-lg transition-all hover:border-blue-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#155EEF] group-hover:bg-[#155EEF] group-hover:text-white transition-colors flex items-center justify-center">
                      <IconComp className="w-6 h-6" />
                    </div>
                    {item.badge && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-[#10234A] group-hover:text-[#155EEF] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#155EEF]">
                  <span>Explore Section</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Code Preview Section */}
        <section className="mb-24">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Instant Implementation
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-2">
              Clean, Expressive Code in Any Language
            </h2>
            <p className="text-sm text-slate-600">
              Integrate verification, name enquiry, and fraud assessment in fewer than 20 lines of code.
            </p>
          </div>

          <CodePreview
            snippets={quickstartSnippets}
            title="NexCheck SDK Quickstart (Node.js & Python)"
            badge="API v2.4"
          />
        </section>

        {/* Core Architectural Tenets */}
        <section className="mb-24 bg-white rounded-3xl p-8 sm:p-14 border border-slate-200/90 shadow-sm">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Architectural Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-4">
              Designed for High-Volume Reliability
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              We eliminate the common pitfalls of fintech integrations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-[#F5F8FF] border border-blue-100 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#10234A]">
                <Cpu className="w-5 h-5 text-blue-600 shrink-0" />
                <span>Deterministic Idempotency</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Replayed requests return the original HTTP status and payload with zero re-execution overhead or duplicate debit risk.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F5F8FF] border border-blue-100 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#10234A]">
                <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
                <span>Strict TLS 1.3 &amp; mTLS</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Mutual TLS authentication is available for enterprise peers requiring client certificate verification alongside API tokens.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F5F8FF] border border-blue-100 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#10234A]">
                <Server className="w-5 h-5 text-blue-600 shrink-0" />
                <span>Exponential Webhook Retries</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                If your receiver endpoint experiences downtime, our webhook engine queues events with exponential backoff retries for up to 72 hours.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <CtaBanner
          headline="Ready to Start Building?"
          subtext="Request sandbox keys to access full test fixtures, mock data, and documentation."
          primaryButtonText="Request Sandbox Access"
          primaryButtonHref="/contact?type=sandbox"
        />
      </div>
    </div>
  );
}
