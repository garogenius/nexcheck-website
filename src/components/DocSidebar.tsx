"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Code2,
  BookOpen,
  Layers,
  Webhook,
  History,
  Terminal,
  ShieldCheck,
  Search,
} from "lucide-react";

interface DocSidebarProps {
  currentCategory?: string;
  onSelectCategory?: (category: string) => void;
  categories?: string[];
}

export function DocSidebar({
  currentCategory,
  onSelectCategory,
  categories = [],
}: DocSidebarProps) {
  const pathname = usePathname();

  const links = [
    { title: "Developer Overview", href: "/developers", icon: Code2 },
    { title: "API Documentation", href: "/developers/documentation", icon: BookOpen },
    { title: "Integration Guides", href: "/developers/guides", icon: Layers },
    { title: "Webhooks", href: "/developers/webhooks", icon: Webhook },
    { title: "API Changelog", href: "/developers/changelog", icon: History, badge: "v2.4" },
  ];

  return (
    <aside className="w-full lg:w-64 shrink-0 space-y-6">
      {/* Navigation Group */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-sm">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3 px-2">
          Developer Hub
        </div>
        <nav className="space-y-1">
          {links.map((link) => {
            const IconComp = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 text-[#155EEF] font-semibold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <IconComp className={`w-4 h-4 ${isActive ? "text-[#155EEF]" : "text-slate-400"}`} />
                  <span>{link.title}</span>
                </div>
                {link.badge && (
                  <span className="px-1.5 py-0.2 text-[10px] font-bold uppercase rounded bg-emerald-100 text-emerald-700">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* API Reference Categories Filter (if on documentation page) */}
      {categories.length > 0 && onSelectCategory && (
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-sm">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3 px-2">
            API Endpoints
          </div>
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => onSelectCategory("All")}
              className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-colors ${
                currentCategory === "All"
                  ? "bg-blue-50 text-[#155EEF] font-semibold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              All Endpoints
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-colors ${
                  currentCategory === cat
                    ? "bg-blue-50 text-[#155EEF] font-semibold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sandbox Quick Help Box */}
      <div className="bg-[#071B33] text-white rounded-2xl p-5 border border-slate-800 shadow-md">
        <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <Terminal className="w-4 h-4" />
          <span>Sandbox Mode</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed mb-4">
          Test end-to-end identity and banking workflows using mock accounts with zero risk or charges.
        </p>
        <Link
          href="/contact?type=sandbox"
          className="inline-block text-xs font-semibold text-white bg-[#155EEF] hover:bg-[#1048C6] px-3.5 py-2 rounded-lg transition-colors"
        >
          Request Sandbox Keys &rarr;
        </Link>
      </div>
    </aside>
  );
}
