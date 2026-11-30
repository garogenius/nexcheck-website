import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Mail,
  MessageSquare,
  Clock,
  ShieldCheck,
  Building2,
  FileQuestion,
  Headphones,
  CheckCircle2,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — NexCheck Enterprise Solutions",
  description:
    "Connect with NexCheck's solutions architects and sales team. Request custom rate cards, sandbox access, or technical advisory.",
};

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Contact Us" }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Context & Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-4">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Enterprise Advisory &amp; Support</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#10234A] tracking-tight leading-tight mb-4">
                Let's Talk About Securing Your Transactions
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                Whether you are evaluating automated identity verification, testing our idempotency gateway,
                or exploring custom commercial volume agreements, our solutions engineers are ready to assist.
              </p>
            </div>

            {/* Direct Channel Cards */}
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#155EEF] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Enterprise Sales
                  </div>
                  <div className="text-sm font-bold text-[#10234A] mt-0.5">sales@nexcheck.com</div>
                  <div className="text-xs text-slate-500 mt-1">Custom volume tier cards &amp; SLA agreements</div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#155EEF] flex items-center justify-center shrink-0">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Technical Support
                  </div>
                  <div className="text-sm font-bold text-[#10234A] mt-0.5">support@nexcheck.com</div>
                  <div className="text-xs text-slate-500 mt-1">24/7 emergency incident desk for active partners</div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#155EEF] flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Partnership Inquiries
                  </div>
                  <div className="text-sm font-bold text-[#10234A] mt-0.5">partners@nexcheck.com</div>
                  <div className="text-xs text-slate-500 mt-1">Switch integration &amp; bank channel peering</div>
                </div>
              </div>
            </div>

            {/* SLA Commitment */}
            <div className="p-6 rounded-2xl bg-[#071322] text-white border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                <Clock className="w-4 h-4" />
                <span>Response Time Commitment</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                General and sales inquiries receive technical specialist responses within 2 business hours.
                Emergency on-call lines operate 24/7 for production institutions.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
