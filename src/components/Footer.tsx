"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getAssetPath } from "@/lib/assets";
import { FOOTER_LINKS } from "@/data/navigation";
import { ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#071B33] text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Newsletter / Quick Action Row */}
        <div className="pb-12 border-b border-slate-800/80 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="text-xl font-bold text-white tracking-tight">
              Stay ahead in identity intelligence & transaction security
            </div>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Get our monthly briefing on financial crime defense, regulatory mandates, and API protocol updates.
            </p>
          </div>
          <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-2.5">
            <input
              type="email"
              placeholder="Enter your work email"
              className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#155EEF] focus:border-transparent min-w-[260px]"
            />
            <button
              type="button"
              onClick={() => alert("Thank you for subscribing to NexCheck Security Briefings.")}
              className="px-5 py-2.5 rounded-xl bg-[#155EEF] hover:bg-[#1048C6] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 whitespace-nowrap shadow-sm shadow-blue-500/20"
            >
              <span>Subscribe</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Multi-Column Links */}
        <div className="py-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="col-span-2">
            <Link href="/" className="inline-block mb-4">
              <div className="flex items-center">
                <Image
                  src={getAssetPath("/brand/logo-dark.png")}
                  alt="NexCheck Logo"
                  width={180}
                  height={34}
                  className="h-8 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm mb-6">
              NexCheck provides institutional identity verification, fraud detection, and transaction security for banks, fintechs, and digital enterprises.
            </p>
            {/* Live Status indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-slate-300 font-medium">All Systems Operational</span>
              <span className="text-slate-500">• 99.99%</span>
            </div>
          </div>

          {/* Solutions Column */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Solutions</h4>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.solutions.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Developers Column */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Developers</h4>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.developers.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Legal Column */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Resources & Legal</h4>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.resources.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
              {FOOTER_LINKS.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; 2026 NexCheck Technologies Limited. All rights reserved. Built for institutional trust and financial scale.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-slate-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-400 transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookie-policy" className="hover:text-slate-400 transition-colors">
              Cookie Policy
            </Link>
            <Link href="/acceptable-use-policy" className="hover:text-slate-400 transition-colors">
              Acceptable Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
