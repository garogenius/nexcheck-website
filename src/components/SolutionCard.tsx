"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  AlertTriangle,
  Building2,
  Repeat,
  Lock,
  Activity,
  ArrowRight,
} from "lucide-react";
import { SolutionDetail } from "@/data/solutions";

const ICON_MAP: Record<string, React.ElementType> = {
  ShieldCheck,
  AlertTriangle,
  Building2,
  Repeat,
  Lock,
  Activity,
};

interface SolutionCardProps {
  solution: SolutionDetail;
}

export function SolutionCard({ solution }: SolutionCardProps) {
  const IconComp = ICON_MAP[solution.iconName] || ShieldCheck;

  return (
    <div className="group relative bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 flex flex-col justify-between">
      {/* Top Tag & Icon */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#155EEF] group-hover:bg-[#155EEF] group-hover:text-white transition-all duration-300 flex items-center justify-center shadow-sm">
            <IconComp className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
            {solution.badge}
          </span>
        </div>

        <h3 className="text-xl font-bold text-[#10234A] group-hover:text-[#155EEF] transition-colors mb-2">
          {solution.shortTitle}
        </h3>

        <p className="text-sm text-slate-600 leading-relaxed mb-6">
          {solution.tagline}
        </p>

        {/* Highlight Stat */}
        {solution.stats[0] && (
          <div className="pt-4 mb-6 border-t border-slate-100 flex items-baseline gap-2">
            <span className="text-xl font-bold text-[#10234A]">{solution.stats[0].value}</span>
            <span className="text-xs text-slate-500">{solution.stats[0].label}</span>
          </div>
        )}
      </div>

      {/* Action Link */}
      <Link
        href={`/solutions/${solution.slug}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#155EEF] group-hover:text-[#1048C6] transition-colors"
      >
        <span>Explore Solution</span>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
