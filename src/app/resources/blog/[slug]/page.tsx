import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Clock,
  ArrowLeft,
  Share2,
  Bookmark,
  CheckCircle2,
  Calendar,
  User,
  ArrowRight,
} from "lucide-react";
import { BLOG_POSTS, BlogPost } from "@/data/blog";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { ShareButton } from "@/components/ShareButton";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: `${post.title} — NexCheck Insights`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = post.relatedSlugs
    .map((rSlug) => BLOG_POSTS.find((p) => p.slug === rSlug))
    .filter(Boolean) as BlogPost[];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Resources", href: "/resources" },
            { label: "Blog", href: "/resources/blog" },
            { label: post.title },
          ]}
        />

        {/* Back link */}
        <div className="mb-8">
          <Link
            href="/resources/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#155EEF] hover:text-[#1048C6]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to all articles</span>
          </Link>
        </div>

        {/* Article Header */}
        <header className="max-w-4xl mb-12">
          <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
            <span className="px-2.5 py-0.5 rounded-full font-bold uppercase bg-blue-50 text-[#155EEF] border border-blue-100">
              {post.category}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {post.publishedAt}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#10234A] tracking-tight leading-tight mb-6">
            {post.title}
          </h1>

          <p className="text-lg text-slate-600 leading-relaxed mb-6">
            {post.excerpt}
          </p>

          {/* Author Card & Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-t border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold text-sm flex items-center justify-center">
                {post.author.name.charAt(0)}
              </div>
              <div>
                <div className="text-sm font-bold text-[#10234A]">{post.author.name}</div>
                <div className="text-xs text-slate-500">{post.author.role}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ShareButton />
            </div>
          </div>
        </header>

        {/* Main Grid: Body + Table of Contents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          {/* Article Body */}
          <article className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm space-y-8 text-slate-700 leading-relaxed text-base">
            <p className="text-lg text-slate-800 font-medium leading-relaxed">
              {post.content.intro}
            </p>

            {post.content.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28 space-y-4 pt-4 border-t border-slate-100">
                <h2 className="text-2xl font-bold text-[#10234A]">
                  {section.title}
                </h2>

                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-slate-600 leading-relaxed">
                    {p}
                  </p>
                ))}

                {section.keyTakeaway && (
                  <div className="p-4 rounded-2xl bg-[#F5F8FF] border border-blue-100 text-sm text-[#10234A] flex items-start gap-3 my-4">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-xs uppercase font-bold tracking-wider text-[#155EEF] mb-0.5">
                        Key Takeaway
                      </strong>
                      <span>{section.keyTakeaway}</span>
                    </div>
                  </div>
                )}
              </section>
            ))}

            <div className="pt-8 border-t border-slate-200">
              <h3 className="text-xl font-bold text-[#10234A] mb-3">Conclusion</h3>
              <p className="text-slate-600 leading-relaxed">
                {post.content.conclusion}
              </p>
            </div>
          </article>

          {/* Right Sidebar: Sticky Table of Contents */}
          <aside className="lg:col-span-4 sticky top-28 self-start space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                Table of Contents
              </div>
              <nav className="space-y-2 text-xs font-medium text-slate-600">
                {post.tableOfContents.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block hover:text-[#155EEF] transition-colors py-1 truncate"
                  >
                    {item.title}
                  </a>
                ))}
              </nav>
            </div>

            {/* Advisory / Demo Box */}
            <div className="bg-[#071322] text-white rounded-2xl p-6 border border-slate-800 shadow-md">
              <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-2">
                Deploy Defense
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Want to see our synthetic fraud prevention or idempotency engines in action?
              </p>
              <Link
                href="/contact"
                className="inline-block text-xs font-semibold text-white bg-[#155EEF] hover:bg-[#1048C6] px-4 py-2 rounded-xl transition-colors shadow-sm"
              >
                Schedule Architecture Review &rarr;
              </Link>
            </div>
          </aside>
        </div>

        {/* Related Articles Section */}
        {relatedPosts.length > 0 && (
          <section className="mb-24">
            <h3 className="text-2xl font-bold text-[#10234A] mb-8">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedPosts.map((rel) => (
                <article
                  key={rel.slug}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                      <span className="font-bold uppercase text-[#155EEF]">{rel.category}</span>
                      <span>•</span>
                      <span>{rel.readTime}</span>
                    </div>
                    <h4 className="text-xl font-bold text-[#10234A] mb-2 leading-snug">
                      <Link href={`/resources/blog/${rel.slug}`} className="hover:text-[#155EEF]">
                        {rel.title}
                      </Link>
                    </h4>
                    <p className="text-xs text-slate-600 line-clamp-2 mb-4">
                      {rel.excerpt}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-400">{rel.publishedAt}</span>
                    <Link
                      href={`/resources/blog/${rel.slug}`}
                      className="text-xs font-semibold text-[#155EEF] hover:underline"
                    >
                      Read &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Bottom CTA */}
        <CtaBanner
          headline="Protect Your Transactions with NexCheck"
          subtext="Join financial innovators who scale with zero-knowledge biometrics and guaranteed idempotency."
        />
      </div>
    </div>
  );
}
