import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Compass,
  FileText,
  HelpCircle,
  LifeBuoy,
  ArrowRight,
  BookOpen,
  ShieldCheck,
  Zap,
  TrendingUp,
} from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";
import { DEVELOPER_GUIDES } from "@/data/developers";
import { FAQS_DATA } from "@/data/faqs";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Resources Hub — NexCheck Insights, Guides & FAQs",
  description:
    "Fintech research, technical implementation whitepapers, compliance guides, and answers to frequently asked questions.",
};

export default function ResourcesOverviewPage() {
  const featuredPost = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];
  const recentPosts = BLOG_POSTS.filter((p) => p.slug !== featuredPost.slug);

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Resources" }]} />

        {/* Hero Section */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-4">
            <Compass className="w-3.5 h-3.5" />
            <span>Knowledge &amp; Industry Intelligence</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#10234A] tracking-tight leading-tight mb-6">
            Fintech Security Research &amp; Implementation Guides
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Stay informed on emerging fraud syndicates, regulatory compliance directives,
            and high-availability transaction architecture.
          </p>
        </div>

        {/* Featured Blog Banner */}
        <div className="mb-20">
          <div className="bg-[#071B33] text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-500/20 text-cyan-400 border border-cyan-500/30">
                  Featured Research
                </span>
                <span className="text-xs text-slate-400">{featuredPost.readTime}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-snug">
                {featuredPost.title}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                {featuredPost.excerpt}
              </p>
              <div className="pt-2 text-xs text-slate-400">
                By <span className="text-white font-medium">{featuredPost.author.name}</span> • {featuredPost.publishedAt}
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <Link
                href={`/resources/blog/${featuredPost.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#155EEF] hover:bg-[#1048C6] text-white text-sm font-semibold transition-all shadow-md shadow-blue-500/25"
              >
                <span>Read Full Article</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Resource Categories Quick Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <Link
            href="/resources/blog"
            className="group bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-lg transition-all hover:border-blue-200"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#155EEF] group-hover:bg-[#155EEF] group-hover:text-white transition-colors flex items-center justify-center mb-4">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#10234A] group-hover:text-[#155EEF] transition-colors mb-2">
              Fintech Blog &amp; Insights
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              Analysis on synthetic identity crime, payment switches, and biometric standards.
            </p>
            <span className="text-xs font-semibold text-[#155EEF] flex items-center gap-1">
              Browse Articles &rarr;
            </span>
          </Link>

          <Link
            href="/resources/faqs"
            className="group bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-lg transition-all hover:border-blue-200"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#155EEF] group-hover:bg-[#155EEF] group-hover:text-white transition-colors flex items-center justify-center mb-4">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#10234A] group-hover:text-[#155EEF] transition-colors mb-2">
              Frequently Asked Questions
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              Answers to technical, regulatory, billing, and sandbox onboarding questions.
            </p>
            <span className="text-xs font-semibold text-[#155EEF] flex items-center gap-1">
              Browse FAQs &rarr;
            </span>
          </Link>

          <Link
            href="/resources/help"
            className="group bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-lg transition-all hover:border-blue-200"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#155EEF] group-hover:bg-[#155EEF] group-hover:text-white transition-colors flex items-center justify-center mb-4">
              <LifeBuoy className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#10234A] group-hover:text-[#155EEF] transition-colors mb-2">
              Help Centre &amp; Troubleshooting
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              Operational troubleshooting, error code directories, and camera SDK optimization.
            </p>
            <span className="text-xs font-semibold text-[#155EEF] flex items-center gap-1">
              Visit Help Centre &rarr;
            </span>
          </Link>
        </div>

        {/* Latest Articles Row */}
        <section className="mb-24">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#10234A]">Latest Articles</h2>
              <p className="text-sm text-slate-500 mt-1">Thought leadership from our engineering team.</p>
            </div>
            <Link
              href="/resources/blog"
              className="text-sm font-semibold text-[#155EEF] hover:text-[#1048C6] flex items-center gap-1"
            >
              All articles &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {recentPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                    <span className="px-2 py-0.5 rounded font-bold uppercase bg-blue-50 text-[#155EEF]">
                      {post.category}
                    </span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#10234A] mb-2 leading-snug">
                    <Link
                      href={`/resources/blog/${post.slug}`}
                      className="hover:text-[#155EEF] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-6">
                    {post.excerpt}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-400">{post.publishedAt}</span>
                  <Link
                    href={`/resources/blog/${post.slug}`}
                    className="text-xs font-semibold text-[#155EEF] hover:underline"
                  >
                    Read article &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <CtaBanner
          headline="Looking for Technical Implementation Guidance?"
          subtext="Our solutions architecture team is available to discuss custom enterprise requirements."
        />
      </div>
    </div>
  );
}
