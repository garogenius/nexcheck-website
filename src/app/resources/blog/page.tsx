"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Clock, ArrowRight, FileText, User } from "lucide-react";
import { BLOG_POSTS, BlogPost } from "@/data/blog";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";

export default function BlogListingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Security", "Architecture", "Fintech Trends"];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Resources", href: "/resources" },
            { label: "Blog & Insights" },
          ]}
        />

        {/* Hero Section */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-4">
            <FileText className="w-3.5 h-3.5" />
            <span>Fintech Intelligence &amp; Analysis</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#10234A] tracking-tight leading-tight mb-4">
            Insights on Fraud Prevention, Identity &amp; Banking Rails
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            In-depth analysis, architectural breakdowns, and regulatory briefings from the NexCheck team.
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-12">
          {/* Category Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? "bg-[#155EEF] text-white shadow-xs"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
            />
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-lg transition-all hover:border-blue-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                  <span className="px-2 py-0.5 rounded font-bold uppercase bg-blue-50 text-[#155EEF]">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-[#10234A] hover:text-[#155EEF] transition-colors mb-3 leading-snug">
                  <Link href={`/resources/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 mb-6">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="text-xs text-slate-500">
                  <span className="font-semibold text-slate-800">{post.author.name}</span>
                  <div className="text-[10px] text-slate-400">{post.publishedAt}</div>
                </div>

                <Link
                  href={`/resources/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#155EEF] hover:text-[#1048C6]"
                >
                  <span>Read</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination UI */}
        <div className="flex items-center justify-center gap-2 mb-24">
          <button
            disabled
            className="px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-400 cursor-not-allowed"
          >
            Previous
          </button>
          <button className="px-3.5 py-1.5 rounded-xl bg-[#155EEF] text-white text-xs font-semibold">
            1
          </button>
          <button
            disabled
            className="px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-400 cursor-not-allowed"
          >
            Next
          </button>
        </div>

        {/* Bottom CTA */}
        <CtaBanner
          headline="Stay Updated on Financial Security"
          subtext="Subscribe to our quarterly intelligence briefings and technical releases."
        />
      </div>
    </div>
  );
}
