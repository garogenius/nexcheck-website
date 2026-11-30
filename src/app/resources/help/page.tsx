"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LifeBuoy,
  Search,
  Rocket,
  Code2,
  ShieldCheck,
  CreditCard,
  ArrowRight,
  Clock,
  CheckCircle2,
  HelpCircle,
} from "lucide-react";
import { HELP_CATEGORIES, HelpCategory, HelpArticle } from "@/data/help";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";

const ICON_MAP: Record<string, React.ElementType> = {
  Rocket,
  Code2,
  ShieldCheck,
  CreditCard,
};

export default function HelpCentrePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const allArticles = HELP_CATEGORIES.flatMap((c) => c.articles);

  const filteredArticles = allArticles.filter((art) => {
    const matchesCategory =
      selectedCategory === "All" || art.category === selectedCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Resources", href: "/resources" },
            { label: "Help Centre" },
          ]}
        />

        {/* Hero Section */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-4">
            <LifeBuoy className="w-3.5 h-3.5" />
            <span>Support &amp; Operational Knowledge Base</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#10234A] tracking-tight leading-tight mb-4">
            How Can We Help You Today?
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            Browse technical walkthroughs, troubleshooting articles, and configuration guides for your NexCheck integration.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-xl">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search help topics (e.g. webhook retry, camera permission, sandbox)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#155EEF] shadow-sm"
            />
          </div>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {HELP_CATEGORIES.map((cat) => {
            const IconComp = ICON_MAP[cat.iconName] || LifeBuoy;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={`text-left p-6 rounded-3xl border transition-all ${
                  selectedCategory === cat.name
                    ? "bg-blue-50/70 border-blue-400 ring-2 ring-blue-500/20 shadow-sm"
                    : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#155EEF] flex items-center justify-center mb-4">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-[#10234A] mb-1">{cat.name}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {cat.description}
                </p>
                <div className="mt-4 text-xs font-semibold text-[#155EEF]">
                  {cat.articles.length} guides &rarr;
                </div>
              </button>
            );
          })}
        </div>

        {/* Article Cards Grid */}
        <section className="mb-24">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-[#10234A]">
              {selectedCategory === "All" ? "All Knowledge Base Articles" : `${selectedCategory} Articles`}
            </h2>
            {selectedCategory !== "All" && (
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className="text-xs font-semibold text-[#155EEF] hover:underline"
              >
                Reset to All Articles
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((art) => (
              <div
                key={art.id}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span className="font-bold text-[#155EEF] uppercase">{art.category}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {art.readTime}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#10234A] mb-2 leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-6">
                    {art.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">Knowledge Base Guide</span>
                  <Link
                    href={`/contact?helpTopic=${art.id}`}
                    className="text-xs font-semibold text-[#155EEF] hover:underline flex items-center gap-1"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <CtaBanner
          headline="Still Need Assistance with Your Setup?"
          subtext="Our enterprise support desk is available around the clock to support your development and operational needs."
          primaryButtonText="Contact Support Desk"
          primaryButtonHref="/contact"
        />
      </div>
    </div>
  );
}
