import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  UserPlus,
  Settings,
  Terminal,
  Code2,
  Send,
  CheckCircle2,
  BarChart3,
  ArrowRight,
  ShieldCheck,
  Layers,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "How It Works — The NexCheck Customer Journey",
  description:
    "Follow the complete seven-stage journey of onboarding, sandbox testing, API integration, and production telemetry with NexCheck.",
};

export default function HowItWorksPage() {
  const journeySteps = [
    {
      step: 1,
      title: "Business Registration",
      subtitle: "Submit corporate credentials and initiate merchant onboarding",
      icon: UserPlus,
      description:
        "Provide your registered legal entity details, official business contact, and primary engineering lead. Our automated compliance pipeline verifies your corporate credentials to establish your dedicated merchant profile.",
      deliverable: "Dedicated tenant ID and legal entity compliance record.",
    },
    {
      step: 2,
      title: "Account Setup & Role-Based Access",
      subtitle: "Configure team permissions, environments, and IP safeguards",
      icon: Settings,
      description:
        "Define administrative roles, invite developers and compliance analysts, and configure security boundaries such as mandatory multi-factor authentication (MFA) and IP CIDR allowlists.",
      deliverable: "Configured team workspace with granular role-based access control (RBAC).",
    },
    {
      step: 3,
      title: "Development Environment Access",
      subtitle: "Instant provisioning of Sandbox test keys and mock fixtures",
      icon: Terminal,
      description:
        "Access your development sandbox immediately upon registration. The sandbox provides pre-configured mock bank accounts, simulated national IDs, test credit records, and deterministic edge scenarios.",
      deliverable: "Active test credentials (nxc_test_...) and sandbox simulator portal.",
    },
    {
      step: 4,
      title: "API & SDK Integration",
      subtitle: "Install pre-built client libraries or integrate REST endpoints",
      icon: Code2,
      description:
        "Embed our lightweight mobile camera capture SDK for iOS and Android, or consume our RESTful APIs in Node.js, Python, or Go. Configure idempotency keys and cryptographic webhook callback endpoints.",
      deliverable: "Fully integrated client application with automated idempotency headers.",
    },
    {
      step: 5,
      title: "Verification Request Submission",
      subtitle: "Dispatch encrypted payloads to the NexCheck Edge Gateway",
      icon: Send,
      description:
        "When customers initiate onboarding, transfer funds, or link bank accounts, your app transmits requests over TLS 1.3 with hardware-enclave signatures and optional client nonces.",
      deliverable: "Encrypted, tamper-evident instruction received at our edge.",
    },
    {
      step: 6,
      title: "Sub-Second Result Handling",
      subtitle: "Receive synchronous responses or cryptographically signed webhooks",
      icon: CheckCircle2,
      description:
        "NexCheck’s neural vision models, civil registry pipes, and distributed lock engines process the instruction, returning verified names, KYC badges, or fraud scores in sub-seconds.",
      deliverable: "Structured JSON response with immutable cryptographic receipt.",
    },
    {
      step: 7,
      title: "Live Monitoring & Usage Management",
      subtitle: "Track throughput, telemetry, and switch health from the console",
      icon: BarChart3,
      description:
        "Gain real-time visibility into verification pass rates, fraud prevention savings, interbank switch latency, and monthly API quota utilization through real-time charts and audit exports.",
      deliverable: "Executive reporting, webhook logs, and automated compliance filings.",
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "How It Works" }]} />

        {/* Hero Section */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Structured Implementation Journey</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#10234A] tracking-tight leading-tight mb-6">
            From Developer Sandbox to Enterprise Production
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Integrating financial-grade security should be predictable, transparent, and seamless.
            Explore the seven stages of the NexCheck implementation lifecycle.
          </p>
        </div>

        {/* Journey Timeline */}
        <div className="relative mb-24">
          {/* Vertical Connecting Line (desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-8 bottom-8 -translate-x-1/2 w-0.5 bg-blue-100" />

          <div className="space-y-12">
            {journeySteps.map((item, idx) => {
              const IconComp = item.icon;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={item.step}
                  className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  {/* Step Bubble Indicator in center */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-blue-600 text-white font-bold text-sm items-center justify-center ring-4 ring-white shadow-md z-10">
                    {item.step}
                  </div>

                  {/* Left Column Content */}
                  <div className={`lg:col-span-5 ${isEven ? "lg:text-right" : "lg:order-2 lg:col-start-8"}`}>
                    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow">
                      <div className={`flex items-center gap-3 mb-3 lg:hidden`}>
                        <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                          {item.step}
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF]">
                          Phase 0{item.step}
                        </span>
                      </div>

                      <div className={`flex items-center gap-3 mb-3 ${isEven ? "lg:justify-end" : ""}`}>
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#155EEF] flex items-center justify-center shrink-0">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <h3 className="text-xl font-bold text-[#10234A]">{item.title}</h3>
                      </div>

                      <div className="text-xs font-semibold text-slate-500 mb-3">{item.subtitle}</div>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        {item.description}
                      </p>

                      <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 bg-[#F5F8FF] p-3 rounded-xl border border-blue-50">
                        <strong className="text-slate-800">Key Milestone:</strong> {item.deliverable}
                      </div>
                    </div>
                  </div>

                  {/* Empty Spacer Column on Opposite Side */}
                  <div className={`hidden lg:block lg:col-span-5 ${isEven ? "lg:col-start-8" : "lg:col-start-1"}`} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Operational Notice Box */}
        <div className="mb-24 p-6 sm:p-8 rounded-3xl bg-amber-50/60 border border-amber-200/80 text-amber-900 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 font-bold">
            !
          </div>
          <div className="text-sm leading-relaxed">
            <strong className="block text-amber-950 font-semibold mb-0.5">
              Implementation Notice for Prospective Partners
            </strong>
            Production accounts require full regulatory KYB verification and signed commercial agreements prior to live credential issuance. All workflows are validated in our Sandbox environment first.
          </div>
        </div>

        {/* Bottom CTA */}
        <CtaBanner
          headline="Start Your Integration Journey Today"
          subtext="Access the developer sandbox, explore interactive endpoint documentation, and test synthetic verification flows in minutes."
        />
      </div>
    </div>
  );
}
