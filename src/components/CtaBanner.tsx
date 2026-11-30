"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { DemoNoticeModal } from "@/components/DemoNoticeModal";

interface CtaBannerProps {
  headline?: string;
  subtext?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  badge?: string;
}

export function CtaBanner({
  headline = "Ready to Build a More Secure Business?",
  subtext = "Integrate automated identity verification, name enquiries, and real-time fraud defense in minutes with institutional reliability.",
  primaryButtonText = "Get Started Free",
  primaryButtonHref,
  secondaryButtonText = "Contact Sales",
  secondaryButtonHref = "/contact",
  badge = "Institutional Grade Infrastructure",
}: CtaBannerProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden rounded-3xl bg-[#071B33] text-white p-8 sm:p-14 border border-slate-800 shadow-2xl">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#155EEF]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#06B6D4]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          {badge && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>{badge}</span>
            </div>
          )}

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
            {headline}
          </h2>

          <p className="text-base sm:text-lg text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            {subtext}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {primaryButtonHref ? (
              <Link
                href={primaryButtonHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#155EEF] hover:bg-[#1048C6] active:bg-[#0d3ea8] text-white font-semibold text-sm transition-all shadow-lg shadow-blue-500/25"
              >
                <span>{primaryButtonText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#155EEF] hover:bg-[#1048C6] active:bg-[#0d3ea8] text-white font-semibold text-sm transition-all shadow-lg shadow-blue-500/25"
              >
                <span>{primaryButtonText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <Link
              href={secondaryButtonHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-white font-semibold text-sm border border-slate-700 transition-colors"
            >
              <span>{secondaryButtonText}</span>
            </Link>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Zero setup fees
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Instant Sandbox credentials
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Sub-3-second verification SLA
            </span>
          </div>
        </div>
      </section>

      <DemoNoticeModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        actionName={primaryButtonText}
      />
    </>
  );
}
