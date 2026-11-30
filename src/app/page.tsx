"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getAssetPath } from "@/lib/assets";
import {
  ShieldCheck,
  AlertTriangle,
  Building2,
  Repeat,
  Lock,
  Activity,
  ArrowRight,
  Play,
  CheckCircle2,
  Code2,
  Cpu,
  Zap,
  Globe,
  Sliders,
  Terminal,
  Layers,
  ChevronRight,
  Shield,
  Sparkles,
} from "lucide-react";
import { SOLUTIONS_DATA } from "@/data/solutions";
import { INDUSTRIES_DATA } from "@/data/industries";
import { PRICING_PLANS } from "@/data/pricing";
import { FAQS_DATA } from "@/data/faqs";
import { CodePreview } from "@/components/CodePreview";
import { PlatformMockup } from "@/components/PlatformMockup";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SolutionCard } from "@/components/SolutionCard";
import { IndustryCard } from "@/components/IndustryCard";
import { CtaBanner } from "@/components/CtaBanner";
import { DemoNoticeModal } from "@/components/DemoNoticeModal";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState("");

  const handleOpenModal = (action: string) => {
    setModalAction(action);
    setModalOpen(true);
  };

  const solutionsList = Object.values(SOLUTIONS_DATA);
  const featuredFaqs = FAQS_DATA.filter((f) => f.featured).slice(0, 8);

  const heroCodeSnippets = [
    {
      language: "cURL",
      code: `curl -X POST https://api.nexcheck.com/v1/verifications/identity \\
  -H "Authorization: Bearer nxc_live_948f29c0182b" \\
  -H "Idempotency-Key: e82b7931-3c99-4ba1-80fc-f646e7f814b2" \\
  -H "Content-Type: application/json" \\
  -d '{
    "document_type": "national_id",
    "document_number": "10293847561",
    "country": "NG"
  }'`,
    },
    {
      language: "Node.js",
      code: `import { NexCheck } from '@nexcheck/node-sdk';

const nexcheck = new NexCheck({ apiKey: process.env.NEXCHECK_SECRET_KEY });

// Real-time verification with automatic idempotency locking
const result = await nexcheck.verifications.verifyIdentity({
  documentType: 'national_id',
  documentNumber: '10293847561',
  country: 'NG',
});

console.log(result.status); // "VERIFIED"
console.log(result.confidenceScore); // 0.998`,
    },
    {
      language: "Python",
      code: `from nexcheck import NexCheck

client = NexCheck(api_key="nxc_live_...")

# Perform instant name enquiry
enquiry = client.banking.name_enquiry(
    bank_code="000013",
    account_number="0123456789"
)

print(enquiry.account_name) # "ADEMOLA OLUWASEUN CHUKWUMA"
print(enquiry.kyc_tier)     # "TIER_3"`,
    },
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* SECTION 1: HERO */}
      <section className="relative pt-10 pb-20 sm:pt-16 sm:pb-28 overflow-hidden bg-gradient-to-b from-white via-[#F5F8FF] to-white border-b border-slate-200/60">
        {/* Ambient Glow Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-blue-400/15 via-cyan-300/15 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Copy & Actions */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              {/* Pill Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#155EEF] animate-pulse" />
                <span>Enterprise-Grade Identity &amp; Transaction Security</span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#10234A] tracking-tight leading-[1.12]">
                Secure Identity.{" "}
                <span className="text-[#155EEF]">Trusted Transactions.</span>
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                NexCheck provides advanced identity verification, fraud detection and transaction
                security for banks, fintechs and businesses.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleOpenModal("Get Started Free")}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#155EEF] hover:bg-[#1048C6] active:bg-[#0d3ea8] text-white font-semibold text-sm transition-all shadow-md shadow-blue-500/25 hover:shadow-lg hover:shadow-blue-500/30"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenModal("Watch Demo Video")}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm border border-slate-200 transition-colors shadow-xs"
                >
                  <div className="w-5 h-5 rounded-full bg-blue-50 text-[#155EEF] flex items-center justify-center">
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </div>
                  <span>Watch Demo</span>
                </button>
              </div>

              {/* Trust Subtext */}
              <div className="pt-4 flex items-center justify-center lg:justify-start gap-4 text-xs text-slate-500">
                <div className="flex -space-x-2">
                  <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-[10px] ring-2 ring-white">
                    JD
                  </div>
                  <div className="w-7 h-7 rounded-full bg-cyan-600 text-white flex items-center justify-center font-bold text-[10px] ring-2 ring-white">
                    KA
                  </div>
                  <div className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-[10px] ring-2 ring-white">
                    TO
                  </div>
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-[10px] ring-2 ring-white">
                    +
                  </div>
                </div>
                <span>
                  Trusted by fast-growing fintechs, microfinance institutions &amp; digital platforms.
                </span>
              </div>
            </div>

            {/* Right Column: Sophisticated Product Illustration */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Visual Frame */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 bg-white p-2">
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-900">
                    <Image
                      src={getAssetPath("/brand/hero-key-visual.png")}
                      alt="NexCheck Identity & Security Platform Interface"
                      fill
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-cover object-center"
                      priority
                    />
                  </div>

                  {/* Floating Overlay Card 1: Identity Verified */}
                  <div className="absolute -top-3 -left-3 sm:-top-5 sm:-left-5 bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-xl border border-slate-100 flex items-center gap-3 animate-bounce [animation-duration:4s]">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#10234A]">Identity Verified</div>
                      <div className="text-[10px] text-emerald-600 font-medium">3D Liveness 99.8% Passed</div>
                    </div>
                  </div>

                  {/* Floating Overlay Card 2: Zero Double Charges */}
                  <div className="absolute -bottom-3 -right-3 sm:-bottom-5 sm:-right-5 bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-xl border border-slate-100 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#155EEF] flex items-center justify-center">
                      <Repeat className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#10234A]">Idempotency Active</div>
                      <div className="text-[10px] text-blue-600 font-medium">0 Double Charges Permitted</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Value Props Strip */}
          <div className="mt-16 pt-10 border-t border-slate-200/70 grid grid-cols-2 md:grid-cols-5 gap-4 lg:gap-6">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#155EEF] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#10234A]">Enterprise-Grade Security</div>
                <div className="text-[11px] text-slate-500 mt-0.5">AES-256 GCM &amp; Ed25519</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#155EEF] flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#10234A]">Real-Time Verification</div>
                <div className="text-[11px] text-slate-500 mt-0.5">&lt; 2.8s median response</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#155EEF] flex items-center justify-center shrink-0">
                <Code2 className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#10234A]">Developer-Friendly APIs</div>
                <div className="text-[11px] text-slate-500 mt-0.5">REST, Webhooks &amp; SDKs</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#155EEF] flex items-center justify-center shrink-0">
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#10234A]">Reliable 99.99% Uptime</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Redundant switch rails</div>
              </div>
            </div>

            <div className="col-span-2 md:col-span-1 flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#155EEF] flex items-center justify-center shrink-0">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#10234A]">Dedicated Support</div>
                <div className="text-[11px] text-slate-500 mt-0.5">24/7 technical on-call</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: SOLUTIONS */}
      <section className="py-20 sm:py-28 bg-[#F5F8FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Platform Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-4">
              Powerful Solutions for a More Secure Digital Economy.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              From automated biometric onboarding to duplicate transaction elimination, NexCheck gives your
              infrastructure defense in depth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {solutionsList.map((sol) => (
              <SolutionCard key={sol.slug} solution={sol} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#155EEF] hover:text-[#1048C6]"
            >
              <span>Explore all solution architectures &amp; specifications</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHY CHOOSE NEXCHECK */}
      <section className="py-20 sm:py-28 bg-white border-t border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Why NexCheck
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-4">
              Built for Trust. Designed for Scale.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              We combine institutional regulatory compliance with hyper-modern developer ergonomics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-[#F5F8FF] border border-blue-100/80 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#155EEF] shadow-sm flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#10234A]">Enterprise-Grade Security</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Zero-knowledge encrypted biometric enclaves, TLS 1.3 transport security, and asymmetric Ed25519 payload signing that shields instructions in transit.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#F5F8FF] border border-blue-100/80 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#155EEF] shadow-sm flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#10234A]">Real-Time Verification</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sub-3-second automated document parsing, optical character extraction, and 3D liveness detection with 99.85% recognition accuracy.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#F5F8FF] border border-blue-100/80 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#155EEF] shadow-sm flex items-center justify-center">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#10234A]">Advanced Fraud Detection</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Continuous AI behavioral scoring, deep device fingerprinting, and consortium graph analytics that identify synthetic fraud syndicates.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#F5F8FF] border border-blue-100/80 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#155EEF] shadow-sm flex items-center justify-center">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#10234A]">Developer-Friendly APIs</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Idempotency headers out of the box, intuitive JSON schemas, comprehensive SDKs for Node.js, Python, and Go, and signed webhooks.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#F5F8FF] border border-blue-100/80 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#155EEF] shadow-sm flex items-center justify-center">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#10234A]">High Availability Architecture</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Multi-region active-active deployment across distributed cloud clusters with automated bank switch failover and 99.99% uptime SLAs.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#F5F8FF] border border-blue-100/80 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#155EEF] shadow-sm flex items-center justify-center">
                <Globe className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#10234A]">Dedicated Technical Support</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Direct access to fintech solutions architects, shared Slack/Teams channels for enterprise tiers, and rapid 24/7 incident response bridges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: HOW NEXCHECK WORKS */}
      <section className="py-20 sm:py-28 bg-[#F5F8FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Customer Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-4">
              How NexCheck Works
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Four streamlined steps from developer sandbox to full enterprise transaction security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center text-sm mb-4">
                01
              </div>
              <h3 className="text-lg font-bold text-[#10234A] mb-2">Create Your Account</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Register your business entity and instantly access our developer portal and fully featured test sandbox environment.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center text-sm mb-4">
                02
              </div>
              <h3 className="text-lg font-bold text-[#10234A] mb-2">Integrate NexCheck</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Add our lightweight mobile SDKs or consume our RESTful JSON APIs with built-in idempotency headers and signed webhooks.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center text-sm mb-4">
                03
              </div>
              <h3 className="text-lg font-bold text-[#10234A] mb-2">Submit Requests</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dispatch identity payloads, name enquiry account numbers, or financial transaction instructions to our secure edge gateway.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center text-sm mb-4">
                04
              </div>
              <h3 className="text-lg font-bold text-[#10234A] mb-2">Receive Results</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Receive verified customer records, account legal names, or fraud risk scores in sub-seconds with complete cryptographic receipts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: INDUSTRIES WE SERVE */}
      <section className="py-20 sm:py-28 bg-white border-t border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Industry Verticals
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-4">
              Tailored Architecture for High-Trust Sectors
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Every financial vertical faces unique compliance and fraud challenges. Explore our dedicated configurations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRIES_DATA.map((ind) => (
              <IndustryCard key={ind.id} industry={ind} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#155EEF] hover:text-[#1048C6]"
            >
              <span>View detailed industry case studies &amp; technical guides</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 6: DEVELOPER EXPERIENCE */}
      <section className="py-20 sm:py-28 bg-[#071322] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
                <Code2 className="w-3.5 h-3.5" />
                <span>Developer-First Infrastructure</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Everything Developers Need to Build with Confidence.
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Engineered by fintech developers for developers. Clean RESTful conventions, pre-built SDKs,
                built-in idempotency headers, and instantaneous sandbox testing environments.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-sm text-slate-300">
                    <strong className="text-white">Idempotency Built-In:</strong> Attach a UUID header to prevent twin charges automatically.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-sm text-slate-300">
                    <strong className="text-white">Cryptographic Webhooks:</strong> Signed with HMAC-SHA256 and timestamps to defeat replay attacks.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-sm text-slate-300">
                    <strong className="text-white">Full-Featured Sandbox:</strong> Mock bank accounts, synthetic identities, and real-time event simulation.
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  href="/developers/documentation"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#155EEF] hover:bg-[#1048C6] text-white text-sm font-semibold transition-colors"
                >
                  <span>Explore API Reference</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/developers/guides"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold transition-colors border border-slate-700"
                >
                  <span>Read Integration Guides</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <CodePreview
                snippets={heroCodeSnippets}
                title="NexCheck Verification & Banking Gateway"
                badge="REST API v2.4"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: SECURITY AND TRUST */}
      <section className="py-20 sm:py-28 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Institutional Security
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-4">
              Security Is Built Into Every Layer.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              We uphold rigorous cryptographic and regulatory principles. No unsupported claims—just mathematical integrity and zero-trust engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-[#F5F8FF] border border-blue-100 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#10234A]">AES-256 &amp; TLS 1.3 Transport</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                All data at rest is stored in zero-knowledge encrypted enclaves. In-transit traffic requires strict TLS 1.3 with Perfect Forward Secrecy (PFS).
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#F5F8FF] border border-blue-100 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#10234A]">Hardware Key Binding</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Client-side cryptographic keys are bound to iOS Secure Enclave and Android Keystore hardware chips, shielding against SIM-swaps and credential harvesting.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#F5F8FF] border border-blue-100 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#10234A]">NDPR &amp; ISO/IEC Standards</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Strict adherence to Nigeria Data Protection Regulation (NDPR) data sovereignty mandates and ISO/IEC 30107-3 biometric presentation attack defense.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: PLATFORM PREVIEW */}
      <section className="py-20 sm:py-28 bg-[#F5F8FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Interactive Preview
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-4">
              Real-Time Platform Operations
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Explore how risk teams, developers, and compliance officers monitor verifications, inspect switch telemetry, and review fraud assessments.
            </p>
          </div>

          <PlatformMockup />
        </div>
      </section>

      {/* SECTION 9: PRICING PREVIEW */}
      <section className="py-20 sm:py-28 bg-white border-t border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Transparent Scaling
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-4">
              Flexible Plans Built for Growth
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Start with free sandbox testing and scale into high-volume institutional pricing as your operations expand.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-3xl p-8 border flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? "bg-[#071B33] text-white border-blue-500/50 shadow-2xl relative lg:-translate-y-2"
                    : "bg-white text-slate-900 border-slate-200/90 shadow-sm hover:shadow-lg"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className={`text-2xl font-bold ${plan.popular ? "text-white" : "text-[#10234A]"}`}>
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="px-3 py-1 text-xs font-bold uppercase rounded-full bg-[#155EEF] text-white">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className={`text-sm leading-relaxed mb-6 ${plan.popular ? "text-slate-300" : "text-slate-600"}`}>
                    {plan.tagline}
                  </p>

                  <div className="py-5 border-t border-b border-slate-200/20 mb-6">
                    <div className={`text-2xl font-extrabold ${plan.popular ? "text-white" : "text-[#10234A]"}`}>
                      {plan.pricingLabel}
                    </div>
                    <div className={`text-xs mt-1 ${plan.popular ? "text-slate-400" : "text-slate-500"}`}>
                      {plan.pricingSubtext}
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8 text-sm">
                    {plan.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            plan.popular ? "text-cyan-400" : "text-emerald-500"
                          }`}
                        />
                        <span className={plan.popular ? "text-slate-200" : "text-slate-700"}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={plan.ctaHref}
                  className={`w-full py-3.5 text-center text-sm font-semibold rounded-xl transition-all block ${
                    plan.popular
                      ? "bg-[#155EEF] hover:bg-[#1048C6] text-white shadow-md shadow-blue-500/25"
                      : "bg-[#F5F8FF] hover:bg-blue-100 text-[#155EEF] border border-blue-200"
                  }`}
                >
                  {plan.ctaText} &rarr;
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/pricing"
              className="text-sm font-semibold text-[#155EEF] hover:text-[#1048C6] inline-flex items-center gap-1.5"
            >
              <span>View full plan comparison table and enterprise features</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 10: FAQS */}
      <section className="py-20 sm:py-28 bg-[#F5F8FF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Clear Answers
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mt-3 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Find instant answers to common questions about NexCheck integration, security, and billing.
            </p>
          </div>

          <FaqAccordion items={featuredFaqs} />

          <div className="mt-10 text-center">
            <Link
              href="/resources/faqs"
              className="text-sm font-semibold text-[#155EEF] hover:text-[#1048C6] inline-flex items-center gap-1.5"
            >
              <span>Browse our comprehensive FAQ knowledge base</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 11: FINAL CTA */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CtaBanner
            headline="Ready to Build a More Secure Business?"
            subtext="Protect your platform from synthetic identity fraud, eliminate duplicate transactions, and validate banking rails with NexCheck."
            primaryButtonText="Get Started Free"
            secondaryButtonText="Contact Sales"
            secondaryButtonHref="/contact"
          />
        </div>
      </section>

      {/* Modal for Demo Notice */}
      <DemoNoticeModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        actionName={modalAction}
      />
    </div>
  );
}
