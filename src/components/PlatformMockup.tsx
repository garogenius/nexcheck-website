"use client";

import React, { useState } from "react";
import Image from "next/image";
import { getAssetPath } from "@/lib/assets";
import {
  ShieldCheck,
  AlertTriangle,
  Building2,
  Repeat,
  Lock,
  Activity,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowUpRight,
  TrendingUp,
  Cpu,
  Search,
  Filter,
} from "lucide-react";

export function PlatformMockup() {
  const [activeTab, setActiveTab] = useState<"kyc" | "banking" | "fraud">("kyc");

  return (
    <div className="w-full rounded-2xl sm:rounded-3xl bg-[#071322] border border-slate-800 shadow-2xl overflow-hidden text-slate-200">
      {/* Mockup Window Top Navigation */}
      <div className="px-4 sm:px-6 py-4 bg-[#0A1A2E] border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <div className="flex items-center gap-2 pl-3 border-l border-slate-700">
            <div className="flex items-center">
              <Image
                src={getAssetPath("/brand/logo-dark.png")}
                alt="NexCheck Console"
                width={120}
                height={23}
                className="h-5 w-auto object-contain"
              />
            </div>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800 text-slate-300">
              Org: Apex Capital MFB
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 text-xs">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-medium">Live Gateway • Production</span>
          </div>
          <span className="hidden md:inline-block text-slate-500 font-mono">
            API v2.4 (99.99% SLA)
          </span>
        </div>
      </div>

      {/* Top Stat Summary Cards */}
      <div className="p-4 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 bg-[#071322]/60 border-b border-slate-800/80">
        <div className="bg-[#0A1F38]/50 border border-slate-800 p-3 sm:p-4 rounded-xl">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>24h Identity Verifications</span>
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">42,918</div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1 font-medium">
            <TrendingUp className="w-3 h-3" />
            <span>99.84% pass rate (&lt; 2.2s latency)</span>
          </div>
        </div>

        <div className="bg-[#0A1F38]/50 border border-slate-800 p-3 sm:p-4 rounded-xl">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Name Enquiry Checks</span>
            <Building2 className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">184,320</div>
          <div className="text-[11px] text-cyan-400 flex items-center gap-1 mt-1 font-medium">
            <Clock className="w-3 h-3" />
            <span>142ms median switch latency</span>
          </div>
        </div>

        <div className="bg-[#0A1F38]/50 border border-slate-800 p-3 sm:p-4 rounded-xl">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Fraud Anomalies Blocked</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">312</div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1 font-medium">
            <CheckCircle2 className="w-3 h-3" />
            <span>₦42.5M loss prevented today</span>
          </div>
        </div>

        <div className="bg-[#0A1F38]/50 border border-slate-800 p-3 sm:p-4 rounded-xl">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Idempotent Deduplication</span>
            <Repeat className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">3,491</div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1 font-medium">
            <CheckCircle2 className="w-3 h-3" />
            <span>0 double charges permitted</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Table & Stream Area */}
      <div className="p-4 sm:p-6">
        {/* Stream Selector Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2 bg-[#0A1A2E] p-1 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab("kyc")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "kyc"
                  ? "bg-[#155EEF] text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Identity & KYC Queue
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("banking")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "banking"
                  ? "bg-[#155EEF] text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Bank Name Enquiries
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("fraud")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "fraud"
                  ? "bg-[#155EEF] text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Fraud & Risk Radar
            </button>
          </div>

          <div className="text-xs text-slate-400 flex items-center gap-2 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Streaming Real-Time Telemetry</span>
          </div>
        </div>

        {/* Tab 1: KYC Queue */}
        {activeTab === "kyc" && (
          <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#0A1A2E]/40 font-mono text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-[#0A1A2E]/90 text-slate-400 text-[11px] uppercase tracking-wider">
                  <th className="p-3">Reference / Session</th>
                  <th className="p-3">Document Type</th>
                  <th className="p-3">Extracted Name</th>
                  <th className="p-3">3D Liveness</th>
                  <th className="p-3">AML Screening</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Latency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="p-3 text-cyan-400 font-semibold">usr_onb_99182</td>
                  <td className="p-3 text-slate-400">National ID (NIN)</td>
                  <td className="p-3 font-sans font-medium text-white">Chukwuma Adebayo</td>
                  <td className="p-3 text-emerald-400">99.8% Passed</td>
                  <td className="p-3 text-emerald-400">CLEARED</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      VERIFIED
                    </span>
                  </td>
                  <td className="p-3 text-right text-slate-400">1.8s</td>
                </tr>
                <tr>
                  <td className="p-3 text-cyan-400 font-semibold">usr_onb_99181</td>
                  <td className="p-3 text-slate-400">Voters Card (PVC)</td>
                  <td className="p-3 font-sans font-medium text-white">Amina Ibrahim Bello</td>
                  <td className="p-3 text-emerald-400">99.4% Passed</td>
                  <td className="p-3 text-emerald-400">CLEARED</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      VERIFIED
                    </span>
                  </td>
                  <td className="p-3 text-right text-slate-400">2.1s</td>
                </tr>
                <tr>
                  <td className="p-3 text-cyan-400 font-semibold">usr_onb_99180</td>
                  <td className="p-3 text-slate-400">Driver License</td>
                  <td className="p-3 font-sans font-medium text-white">Oluwaseun Balogun</td>
                  <td className="p-3 text-amber-400">Low Light (Auto-Fixed)</td>
                  <td className="p-3 text-emerald-400">CLEARED</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      VERIFIED
                    </span>
                  </td>
                  <td className="p-3 text-right text-slate-400">2.7s</td>
                </tr>
                <tr>
                  <td className="p-3 text-cyan-400 font-semibold">usr_onb_99179</td>
                  <td className="p-3 text-slate-400">International Passport</td>
                  <td className="p-3 font-sans font-medium text-slate-400">Unknown (Screen Replay)</td>
                  <td className="p-3 text-rose-400">0.02% (Spoof Detected)</td>
                  <td className="p-3 text-slate-500">—</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-rose-500/20 text-rose-400 border border-rose-500/30">
                      REJECTED
                    </span>
                  </td>
                  <td className="p-3 text-right text-slate-400">0.9s</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: Bank Name Enquiry */}
        {activeTab === "banking" && (
          <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#0A1A2E]/40 font-mono text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-[#0A1A2E]/90 text-slate-400 text-[11px] uppercase tracking-wider">
                  <th className="p-3">Account Number</th>
                  <th className="p-3">Target Bank</th>
                  <th className="p-3">Resolved Legal Account Name</th>
                  <th className="p-3">Account State</th>
                  <th className="p-3">KYC Tier</th>
                  <th className="p-3 text-right">Switch Latency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="p-3 text-cyan-400 font-semibold">0123456789</td>
                  <td className="p-3 font-sans text-white">Access Bank (044)</td>
                  <td className="p-3 font-sans font-semibold text-emerald-300">
                    ADEMOLA OLUWASEUN CHUKWUMA
                  </td>
                  <td className="p-3 text-emerald-400">ACTIVE</td>
                  <td className="p-3 text-slate-400">TIER_3</td>
                  <td className="p-3 text-right text-emerald-400">118ms</td>
                </tr>
                <tr>
                  <td className="p-3 text-cyan-400 font-semibold">1029384756</td>
                  <td className="p-3 font-sans text-white">Zenith Bank (057)</td>
                  <td className="p-3 font-sans font-semibold text-emerald-300">
                    FATIMA UMAR DANJUMA
                  </td>
                  <td className="p-3 text-emerald-400">ACTIVE</td>
                  <td className="p-3 text-slate-400">TIER_3</td>
                  <td className="p-3 text-right text-emerald-400">92ms</td>
                </tr>
                <tr>
                  <td className="p-3 text-cyan-400 font-semibold">2091827364</td>
                  <td className="p-3 font-sans text-white">Kuda Microfinance Bank (090267)</td>
                  <td className="p-3 font-sans font-semibold text-emerald-300">
                    EMEKA GODSWILL OKONKWO
                  </td>
                  <td className="p-3 text-emerald-400">ACTIVE</td>
                  <td className="p-3 text-slate-400">TIER_2</td>
                  <td className="p-3 text-right text-emerald-400">154ms</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 3: Fraud Radar */}
        {activeTab === "fraud" && (
          <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#0A1A2E]/40 font-mono text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-[#0A1A2E]/90 text-slate-400 text-[11px] uppercase tracking-wider">
                  <th className="p-3">Transaction Intent</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Risk Assessment</th>
                  <th className="p-3">Device / Hash Reputation</th>
                  <th className="p-3">Action Prescribed</th>
                  <th className="p-3 text-right">Idempotency Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="p-3 text-cyan-400 font-semibold">P2P_TRANSFER</td>
                  <td className="p-3 font-sans text-white font-medium">₦45,000.00</td>
                  <td className="p-3 text-emerald-400">Score: 4 / 100 (Safe)</td>
                  <td className="p-3 text-slate-400">Trusted Hardware Enclave</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      ALLOW
                    </span>
                  </td>
                  <td className="p-3 text-right text-emerald-400">Atomic Lock Resolved</td>
                </tr>
                <tr>
                  <td className="p-3 text-cyan-400 font-semibold">CARD_WITHDRAWAL</td>
                  <td className="p-3 font-sans text-white font-medium">₦1,250,000.00</td>
                  <td className="p-3 text-amber-400">Score: 58 / 100 (Velocity Anomaly)</td>
                  <td className="p-3 text-slate-400">New Device + SIM Change (&lt; 2h)</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-500/20 text-amber-400 border border-amber-500/30">
                      CHALLENGE (3D OTP)
                    </span>
                  </td>
                  <td className="p-3 text-right text-slate-400">Pending Auth</td>
                </tr>
                <tr>
                  <td className="p-3 text-cyan-400 font-semibold">BATCH_TRANSFER</td>
                  <td className="p-3 font-sans text-white font-medium">₦5,400,000.00</td>
                  <td className="p-3 text-rose-400">Score: 94 / 100 (Syndicate Ring)</td>
                  <td className="p-3 text-rose-400">Emulator / Hooking Tool Hooked</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-rose-500/20 text-rose-400 border border-rose-500/30">
                      BLOCK & ALERT
                    </span>
                  </td>
                  <td className="p-3 text-right text-rose-400">Terminated (Zero Charge)</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Mockup Footer Bar */}
      <div className="px-4 sm:px-6 py-3 bg-[#050E1A] border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Cpu className="w-3.5 h-3.5 text-cyan-400" />
          <span>Real-time consensus cluster synced across Lagos, London, and Frankfurt</span>
        </div>
        <span className="font-mono text-emerald-400">AES-256 GCM Encrypted</span>
      </div>
    </div>
  );
}
