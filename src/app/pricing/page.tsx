"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  Zap,
  Building2,
  Sparkles,
} from "lucide-react";
import { PRICING_PLANS, PRICING_FAQS } from "@/data/pricing";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");

  const faqItems = PRICING_FAQS.map((f, idx) => ({
    id: `pricing-faq-${idx}`,
    category: "General" as const,
    question: f.question,
    answer: f.answer,
  }));

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Pricing" }]} />

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Configurable Commercial Agreements</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#10234A] tracking-tight leading-tight mb-4">
            Predictable Scaling for Regulated Institutions
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            Access developer test sandboxes free of charge, with flexible volume-tiered commercial agreements
            engineered to scale seamlessly alongside your monthly active user base.
          </p>

          {/* Billing Commitment Toggle */}
          <div className="inline-flex items-center p-1 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                billingCycle === "monthly"
                  ? "bg-[#155EEF] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Standard Tiered
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("annual")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
                billingCycle === "annual"
                  ? "bg-[#155EEF] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span>Annual Enterprise Commitment</span>
              <span className="px-1.5 py-0.5 text-[10px] uppercase font-bold rounded-full bg-emerald-100 text-emerald-800">
                Custom Volume Discount
              </span>
            </button>
          </div>
        </div>

        {/* Plan Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-8 sm:p-10 border flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? "bg-[#071B33] text-white border-blue-500 shadow-2xl relative lg:-translate-y-3 ring-1 ring-blue-500/50"
                  : "bg-white text-slate-900 border-slate-200/90 shadow-sm hover:shadow-lg"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`text-2xl font-bold ${plan.popular ? "text-white" : "text-[#10234A]"}`}>
                    {plan.name}
                  </h3>
                  {plan.badge && (
                    <span className="px-3 py-1 text-xs font-bold uppercase rounded-full bg-[#155EEF] text-white shadow-xs">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <p className={`text-sm leading-relaxed mb-6 min-h-[44px] ${plan.popular ? "text-slate-300" : "text-slate-600"}`}>
                  {plan.tagline}
                </p>

                <div className="py-6 border-t border-b border-slate-200/20 mb-8">
                  <div className={`text-3xl font-extrabold ${plan.popular ? "text-white" : "text-[#10234A]"}`}>
                    {plan.pricingLabel}
                  </div>
                  <div className={`text-xs mt-1.5 leading-snug ${plan.popular ? "text-slate-400" : "text-slate-500"}`}>
                    {plan.pricingSubtext}
                  </div>
                </div>

                <div className="text-xs font-bold uppercase tracking-wider mb-4 text-slate-400">
                  Plan Inclusions:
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

        {/* Plan Comparison Matrix */}
        <section className="mb-24 bg-white rounded-3xl p-6 sm:p-12 border border-slate-200/90 shadow-sm overflow-hidden">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Detailed Feature Matrix
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#10234A] mt-3 mb-2">
              Compare Platform Capabilities
            </h2>
            <p className="text-sm text-slate-600">
              Review verification limits, SDK support, SLAs, and technical response times across plans.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-slate-200 text-sm font-bold text-[#10234A]">
                  <th className="py-4 px-4 w-1/3">Feature Category</th>
                  <th className="py-4 px-4 w-1/5 text-center">Starter</th>
                  <th className="py-4 px-4 w-1/5 text-center text-[#155EEF]">Business</th>
                  <th className="py-4 px-4 w-1/5 text-center">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {/* Loop categories from Business plan */}
                {PRICING_PLANS[1].features.map((cat, catIdx) => (
                  <React.Fragment key={catIdx}>
                    <tr className="bg-slate-50 font-bold text-xs uppercase tracking-wider text-slate-600">
                      <td colSpan={4} className="py-3 px-4">
                        {cat.category}
                      </td>
                    </tr>
                    {cat.items.map((item, itemIdx) => {
                      const starterItem = PRICING_PLANS[0].features[catIdx]?.items[itemIdx];
                      const businessItem = PRICING_PLANS[1].features[catIdx]?.items[itemIdx];
                      const enterpriseItem = PRICING_PLANS[2].features[catIdx]?.items[itemIdx];

                      const renderVal = (val: boolean | string | undefined) => {
                        if (val === true) return <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" />;
                        if (val === false || val === undefined)
                          return <XCircle className="w-4 h-4 text-slate-300 mx-auto" />;
                        return <span className="text-xs font-medium text-slate-700">{val}</span>;
                      };

                      return (
                        <tr key={itemIdx} className="hover:bg-slate-50/60 transition-colors">
                          <td className="py-3 px-4 font-medium text-slate-800">{item.name}</td>
                          <td className="py-3 px-4 text-center">{renderVal(starterItem?.included)}</td>
                          <td className="py-3 px-4 text-center bg-blue-50/30">
                            {renderVal(businessItem?.included)}
                          </td>
                          <td className="py-3 px-4 text-center">{renderVal(enterpriseItem?.included)}</td>
                        </tr>
                      );
                    })}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Pricing FAQs */}
        <section className="mb-24 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#10234A]">
              Billing &amp; Commercial FAQ
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Common questions regarding invoicing, volume tiers, and sandbox access.
            </p>
          </div>

          <FaqAccordion items={faqItems} />
        </section>

        {/* Bottom CTA */}
        <CtaBanner
          headline="Have Custom Volume or Regional Licensing Requirements?"
          subtext="Our enterprise commercial team creates tailored agreements with custom SLAs and payment terms."
          primaryButtonText="Speak with Enterprise Sales"
          primaryButtonHref="/contact?type=enterprise"
        />
      </div>
    </div>
  );
}
