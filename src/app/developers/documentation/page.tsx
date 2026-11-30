"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  Code2,
  Copy,
  Check,
  Terminal,
  BookOpen,
  ArrowRight,
  ExternalLink,
  ShieldAlert,
} from "lucide-react";
import { API_ENDPOINTS, ApiEndpoint } from "@/data/developers";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DocSidebar } from "@/components/DocSidebar";

export default function ApiDocumentationPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = Array.from(new Set(API_ENDPOINTS.map((e) => e.category)));

  const filteredEndpoints = API_ENDPOINTS.filter((endpoint) => {
    const matchesCategory =
      selectedCategory === "All" || endpoint.category === selectedCategory;
    const matchesSearch =
      endpoint.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      endpoint.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
      endpoint.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Developers", href: "/developers" },
            { label: "API Documentation" },
          ]}
        />

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Navigation Sidebar */}
          <DocSidebar
            currentCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            categories={categories}
          />

          {/* Main Content Area */}
          <main className="flex-1 w-full space-y-10">
            {/* Docs Header & Search Bar */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-3">
                <BookOpen className="w-3.5 h-3.5" />
                <span>REST API Specification v2.4</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mb-2">
                API Reference &amp; Specifications
              </h1>
              <p className="text-sm text-slate-600 mb-6">
                All requests to NexCheck must be transmitted over HTTPS with valid Authorization Bearer tokens.
              </p>

              {/* Search Bar */}
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter endpoints by name, HTTP method, or path (e.g. name-enquiry)..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#155EEF] focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Endpoints List */}
            <div className="space-y-10">
              {filteredEndpoints.map((ep, idx) => {
                const endpointAnchor = ep.name.toLowerCase().replace(/\s+/g, "-");
                const methodColor =
                  ep.method === "POST"
                    ? "bg-blue-600 text-white"
                    : ep.method === "GET"
                    ? "bg-emerald-600 text-white"
                    : "bg-amber-600 text-white";

                return (
                  <article
                    key={idx}
                    id={endpointAnchor}
                    className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm scroll-mt-24 space-y-6"
                  >
                    {/* Endpoint Title & Route */}
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                        <span>{ep.category}</span>
                      </div>
                      <h2 className="text-2xl font-bold text-[#10234A] mb-2">{ep.name}</h2>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        {ep.description}
                      </p>

                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 font-mono text-xs">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${methodColor}`}>
                          {ep.method}
                        </span>
                        <span className="text-slate-800 font-semibold">{ep.path}</span>
                      </div>
                    </div>

                    {/* Headers Table */}
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Headers
                      </h3>
                      <div className="overflow-x-auto rounded-xl border border-slate-200">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                              <th className="p-2.5 font-semibold">Header Key</th>
                              <th className="p-2.5 font-semibold">Example Value</th>
                              <th className="p-2.5 font-semibold">Required</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 font-mono text-slate-700">
                            {ep.requestHeaders.map((h, hIdx) => (
                              <tr key={hIdx}>
                                <td className="p-2.5 font-semibold text-slate-900">{h.key}</td>
                                <td className="p-2.5 text-slate-500">{h.value}</td>
                                <td className="p-2.5">
                                  {h.required ? (
                                    <span className="text-rose-600 font-sans font-bold">Yes</span>
                                  ) : (
                                    <span className="text-slate-400 font-sans">Optional</span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Request Body (if applicable) */}
                    {ep.requestBody && (
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                            Request Body (application/json)
                          </h3>
                          <button
                            type="button"
                            onClick={() => handleCopy(`req-${idx}`, ep.requestBody!)}
                            className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-900"
                          >
                            {copiedId === `req-${idx}` ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                <span className="text-emerald-600">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy Body</span>
                              </>
                            )}
                          </button>
                        </div>
                        <div className="rounded-xl overflow-hidden bg-[#071322] border border-slate-800 p-4 font-mono text-xs text-slate-200">
                          <pre className="overflow-x-auto">
                            <code>{ep.requestBody}</code>
                          </pre>
                        </div>
                      </div>
                    )}

                    {/* Response Sample */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                          Response Sample (HTTP 200 OK)
                        </h3>
                        <button
                          type="button"
                          onClick={() => handleCopy(`res-${idx}`, ep.responseSample)}
                          className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-900"
                        >
                          {copiedId === `res-${idx}` ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              <span className="text-emerald-600">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Response</span>
                            </>
                          )}
                        </button>
                      </div>
                      <div className="rounded-xl overflow-hidden bg-[#071322] border border-slate-800 p-4 font-mono text-xs text-emerald-300">
                        <pre className="overflow-x-auto">
                          <code>{ep.responseSample}</code>
                        </pre>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </main>

          {/* Right-Side "On this page" Contents TOC */}
          <aside className="hidden xl:block w-60 shrink-0 sticky top-28 self-start bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
              On This Page
            </div>
            <nav className="space-y-1.5 text-xs text-slate-600">
              {filteredEndpoints.map((ep, idx) => {
                const anchor = ep.name.toLowerCase().replace(/\s+/g, "-");
                return (
                  <a
                    key={idx}
                    href={`#${anchor}`}
                    className="block hover:text-[#155EEF] transition-colors py-1 truncate"
                  >
                    {ep.name}
                  </a>
                );
              })}
            </nav>
            <div className="mt-6 pt-4 border-t border-slate-100 text-[11px] text-slate-400">
              Need custom API parameters? Contact <Link href="/contact" className="text-[#155EEF] font-semibold">solutions</Link>.
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
