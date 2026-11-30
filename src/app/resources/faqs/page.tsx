"use client";

import React from "react";
import Link from "next/link";
import { HelpCircle, Search, ArrowRight, MessageSquare } from "lucide-react";
import { FAQS_DATA } from "@/data/faqs";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";

export default function FaqsPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Resources", href: "/resources" },
            { label: "FAQs" },
          ]}
        />

        {/* Hero Section */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Knowledge Base &amp; Answers</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#10234A] tracking-tight leading-tight mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Find answers to questions about identity verification workflows, bank directory lookups,
            idempotency guarantees, billing models, and developer sandbox environments.
          </p>
        </div>

        {/* Accordion with live filter enabled */}
        <div className="mb-20">
          <FaqAccordion items={FAQS_DATA} allowFilter={true} />
        </div>

        {/* Need more help banner */}
        <div className="mb-24 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-2xl font-bold text-[#10234A]">Can't find what you're looking for?</h3>
            <p className="text-sm text-slate-600 max-w-lg">
              Our technical support and solutions architecture teams are available to address custom compliance inquiries.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3.5 rounded-xl bg-[#155EEF] hover:bg-[#1048C6] text-white text-sm font-semibold transition-colors shrink-0 shadow-sm shadow-blue-500/20"
          >
            Contact Support &rarr;
          </Link>
        </div>

        {/* Bottom CTA */}
        <CtaBanner
          headline="Ready to Integrate NexCheck?"
          subtext="Request sandbox keys to access full test fixtures, mock data, and documentation."
          primaryButtonText="Request Sandbox Access"
          primaryButtonHref="/contact?type=sandbox"
        />
      </div>
    </div>
  );
}
