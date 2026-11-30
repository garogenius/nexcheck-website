import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert, Cookie } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Cookie Policy — NexCheck Technologies",
  description:
    "Explanation of how NexCheck utilizes essential cookies, security tokens, and local storage to protect accounts and ensure session integrity.",
};

export default function CookiePolicyPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Cookie Policy" }]} />

        {/* Legal Review Disclaimer */}
        <div className="mb-8 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
          <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong className="font-semibold block mb-0.5">DRAFT POLICY — SUBJECT TO FORMAL LEGAL REVIEW</strong>
            This Cookie Policy describes NexCheck's use of cookies and browser local storage mechanisms.
          </div>
        </div>

        <header className="mb-12 border-b border-slate-200 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-3">
            <Cookie className="w-3.5 h-3.5" />
            <span>Browser Storage &amp; Cookies</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mb-2">
            NexCheck Cookie Policy
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: November 30, 2026 • Effective Date: January 1, 2027
          </p>
        </header>

        <div className="space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">1. What Are Cookies?</h2>
            <p>
              Cookies are small alphanumeric files placed on your browser or device when visiting our website or using our web-based developer console. They allow our platform to recognize your session and protect against cross-site request forgery (CSRF).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">2. Essential Cookies We Deploy</h2>
            <p>
              NexCheck strictly prioritizes <strong>Strictly Necessary</strong> cookies. We do not deploy third-party advertising tracking cookies or data broker retargeting scripts.
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200 my-4">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                    <th className="p-3 font-semibold">Cookie Name</th>
                    <th className="p-3 font-semibold">Purpose</th>
                    <th className="p-3 font-semibold">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono text-slate-600">
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">__Host-nxc_session</td>
                    <td className="p-3 font-sans">Maintains authenticated session state in console</td>
                    <td className="p-3">Session / 24h</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">__Secure-csrf_token</td>
                    <td className="p-3 font-sans">Protects API forms against CSRF attacks</td>
                    <td className="p-3">Session</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">nxc_env_pref</td>
                    <td className="p-3 font-sans">Remembers active console environment (Sandbox / Live)</td>
                    <td className="p-3">30 Days</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">3. How to Manage Cookie Preferences</h2>
            <p>
              You can control and disable cookies through your browser settings. However, disabling essential security cookies will prevent authentication into the NexCheck developer console.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#10234A]">4. Contact Us</h2>
            <p>
              Questions regarding our cookie practices should be directed to <code className="text-blue-600">security@nexcheck.com</code>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
