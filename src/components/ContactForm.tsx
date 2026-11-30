"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Building,
  Mail,
  User,
  Phone,
  HelpCircle,
  MessageSquare,
  Sparkles,
} from "lucide-react";

const contactSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  company: z.string().min(2, "Company or institution name is required"),
  businessEmail: z.string().email("Please provide a valid business email address"),
  phoneNumber: z.string().min(7, "Please enter a valid contact phone number"),
  category: z.enum(["General Enquiries", "Sales", "Technical Support", "Partnerships"]),
  subject: z.string().min(4, "Subject must be at least 4 characters"),
  message: z.string().min(15, "Message must provide at least 15 characters of detail"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      category: "Sales",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    // Simulate UI processing
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmittedData(data);
    setSubmitted(true);
    reset();
  };

  if (submitted && submittedData) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-emerald-100 shadow-xl text-center animate-in zoom-in-95 duration-200">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          Inquiry Successfully Staged
        </span>
        <h3 className="text-2xl font-bold text-[#10234A] mt-3 mb-2">
          Thank you, {submittedData.fullName}
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto mb-6">
          Your request regarding <strong>{submittedData.category}</strong> for{" "}
          <strong>{submittedData.company}</strong> has been logged in this demo environment. In production, our enterprise solutions team responds within 2 business hours.
        </p>

        <div className="bg-[#F5F8FF] rounded-2xl p-4 max-w-sm mx-auto text-left text-xs text-slate-600 mb-6 space-y-1 border border-blue-100">
          <div><strong className="text-slate-800">Email:</strong> {submittedData.businessEmail}</div>
          <div><strong className="text-slate-800">Subject:</strong> {submittedData.subject}</div>
          <div><strong className="text-slate-800">Status:</strong> Ready for enterprise dispatch</div>
        </div>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-6 py-2.5 rounded-xl bg-[#155EEF] hover:bg-[#1048C6] text-white text-sm font-semibold transition-colors shadow-sm shadow-blue-500/20"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xl"
      noValidate
    >
      <div className="mb-8">
        <h3 className="text-xl sm:text-2xl font-bold text-[#10234A]">Send Us a Message</h3>
        <p className="text-sm text-slate-500 mt-1">
          Tell us about your organization and requirements. Our specialists will connect with you.
        </p>
      </div>

      {/* Category Selector Tabs */}
      <div className="mb-6">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
          Inquiry Category
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(["Sales", "General Enquiries", "Technical Support", "Partnerships"] as const).map(
            (cat) => (
              <label
                key={cat}
                className="flex items-center justify-center text-center p-2.5 rounded-xl text-xs font-semibold border cursor-pointer transition-all has-[:checked]:bg-[#155EEF] has-[:checked]:text-white has-[:checked]:border-blue-600 has-[:checked]:shadow-sm bg-slate-50/60 border-slate-200 text-slate-700 hover:bg-slate-100"
              >
                <input
                  type="radio"
                  value={cat}
                  {...register("category")}
                  className="sr-only"
                />
                <span>{cat}</span>
              </label>
            )
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Full Name <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              {...register("fullName")}
              placeholder="e.g. Sarah Jenkins"
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border bg-slate-50/40 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                errors.fullName
                  ? "border-rose-400 focus:ring-rose-400"
                  : "border-slate-200 focus:ring-[#155EEF]"
              }`}
            />
          </div>
          {errors.fullName && (
            <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.fullName.message}</span>
            </p>
          )}
        </div>

        {/* Company */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Company / Organization <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <Building className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              {...register("company")}
              placeholder="e.g. Apex Horizon Bank"
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border bg-slate-50/40 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                errors.company
                  ? "border-rose-400 focus:ring-rose-400"
                  : "border-slate-200 focus:ring-[#155EEF]"
              }`}
            />
          </div>
          {errors.company && (
            <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.company.message}</span>
            </p>
          )}
        </div>

        {/* Business Email */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Work Email Address <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="email"
              {...register("businessEmail")}
              placeholder="s.jenkins@apexbank.com"
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border bg-slate-50/40 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                errors.businessEmail
                  ? "border-rose-400 focus:ring-rose-400"
                  : "border-slate-200 focus:ring-[#155EEF]"
              }`}
            />
          </div>
          {errors.businessEmail && (
            <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.businessEmail.message}</span>
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Phone Number <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="tel"
              {...register("phoneNumber")}
              placeholder="+234 803 123 4567"
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border bg-slate-50/40 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                errors.phoneNumber
                  ? "border-rose-400 focus:ring-rose-400"
                  : "border-slate-200 focus:ring-[#155EEF]"
              }`}
            />
          </div>
          {errors.phoneNumber && (
            <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.phoneNumber.message}</span>
            </p>
          )}
        </div>
      </div>

      {/* Subject */}
      <div className="mb-5">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
          Subject / Project Scope <span className="text-rose-500">*</span>
        </label>
        <div className="relative">
          <HelpCircle className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            {...register("subject")}
            placeholder="e.g. Identity verification integration for 150,000 monthly active users"
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border bg-slate-50/40 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:bg-white transition-all ${
              errors.subject
                ? "border-rose-400 focus:ring-rose-400"
                : "border-slate-200 focus:ring-[#155EEF]"
            }`}
          />
        </div>
        {errors.subject && (
          <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            <span>{errors.subject.message}</span>
          </p>
        )}
      </div>

      {/* Message */}
      <div className="mb-6">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
          Project Details / Requirements <span className="text-rose-500">*</span>
        </label>
        <div className="relative">
          <MessageSquare className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
          <textarea
            rows={4}
            {...register("message")}
            placeholder="Tell us about your technical timeline, expected transaction volume, or specific compliance questions..."
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border bg-slate-50/40 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:bg-white transition-all ${
              errors.message
                ? "border-rose-400 focus:ring-rose-400"
                : "border-slate-200 focus:ring-[#155EEF]"
            }`}
          />
        </div>
        {errors.message && (
          <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            <span>{errors.message.message}</span>
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3.5 px-6 rounded-xl bg-[#155EEF] hover:bg-[#1048C6] active:bg-[#0d3ea8] text-white font-semibold text-sm transition-all shadow-md shadow-blue-500/25 flex items-center justify-center gap-2 disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Validating & Staging...</span>
          </>
        ) : (
          <>
            <span>Submit Message</span>
            <Send className="w-4 h-4" />
          </>
        )}
      </button>

      <p className="text-[11px] text-slate-400 text-center mt-3">
        By submitting, you agree to NexCheck's Privacy Policy and commercial communication terms.
      </p>
    </form>
  );
}
