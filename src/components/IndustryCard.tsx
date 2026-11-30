"use client";

import React from "react";
import Link from "next/link";
import {
  Landmark,
  Building,
  Zap,
  CreditCard,
  DollarSign,
  Shield,
  Briefcase,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { IndustryDetail } from "@/data/industries";

const ICON_MAP: Record<string, React.ElementType> = {
  Landmark,
  Building,
  Zap,
  CreditCard,
  DollarSign,
  Shield,
  Briefcase,
  ShoppingBag,
};

interface IndustryCardProps {
  industry: IndustryDetail;
}

export function IndustryCard({ industry }: IndustryCardProps) {
  const IconComp = ICON_MAP[industry.iconName] || Landmark;

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-blue-200 flex flex-col justify-between group">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-2xl bg-[#F5F8FF] text-[#155EEF] group-hover:bg-[#155EEF] group-hover:text-white transition-all duration-300 flex items-center justify-center border border-blue-100">
            <IconComp className="w-6 h-6" />
          </div>
          <div className="text-right">
            <span className="text-base font-bold text-[#10234A] block">{industry.stats.value}</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider">{industry.stats.label}</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-[#10234A] group-hover:text-[#155EEF] transition-colors mb-2">
          {industry.name}
        </h3>

        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          {industry.description}
        </p>

        {/* Key Highlights */}
        <div className="space-y-2 mb-6 pt-4 border-t border-slate-100">
          {industry.keyBenefits.slice(0, 2).map((benefit, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <Link
          href={`/industries#${industry.id}`}
          className="text-xs font-semibold text-[#155EEF] hover:text-[#1048C6] flex items-center gap-1 group-hover:gap-1.5 transition-all"
        >
          <span>View Industry Architecture</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
