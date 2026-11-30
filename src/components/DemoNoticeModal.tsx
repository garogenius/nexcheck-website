"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, ShieldAlert, ArrowRight, ExternalLink, CheckCircle2 } from "lucide-react";

interface DemoNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  actionName: string;
}

export function DemoNoticeModal({ isOpen, onClose, actionName }: DemoNoticeModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 sm:p-8 animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#155EEF]">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#155EEF]">
              Public Website Phase Notice
            </span>
            <h3 className="text-lg font-bold text-[#10234A]">{actionName || "Action Selected"}</h3>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          You triggered the <strong>{actionName || "feature"}</strong> action. This deployment is the 
          <strong> complete public marketing website</strong> for NexCheck. In accordance with project 
          scoping rules, the business dashboard, authentication services, live backend APIs, and merchant 
          organization console will be connected in subsequent phases.
        </p>

        <div className="bg-[#F5F8FF] border border-blue-100 rounded-xl p-4 mb-6 space-y-2">
          <div className="text-xs font-semibold text-[#10234A] uppercase tracking-wide">
            Available in this release:
          </div>
          <ul className="text-xs text-slate-600 space-y-1.5">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Full documentation & interactive API guides</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Six detailed solution architectures & use cases</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Interactive contact form with validation</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Configurable pricing tiers and plan comparison</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/contact"
            onClick={onClose}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#155EEF] hover:bg-[#1048C6] rounded-xl shadow-sm transition-all"
          >
            <span>Contact Sales / Request Demo</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
          >
            Continue Browsing
          </button>
        </div>
      </div>
    </div>
  );
}
