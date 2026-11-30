"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Webhook,
  ShieldCheck,
  Clock,
  Code2,
  Copy,
  Check,
  Terminal,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { WEBHOOK_EVENTS, WebhookEvent } from "@/data/developers";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DocSidebar } from "@/components/DocSidebar";
import { CodePreview } from "@/components/CodePreview";

export default function WebhooksPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const signatureVerificationSnippet = [
    {
      language: "Node.js",
      code: `import crypto from 'crypto';

// Verify incoming NexCheck Webhook HMAC-SHA256 signature
export function verifySignature(
  rawPayload: string,
  signatureHeader: string,
  webhookSecret: string
): boolean {
  // Format: 't=1732963800,v1=9f82c312...'
  const parts = signatureHeader.split(',');
  const timestamp = parts.find((p) => p.startsWith('t='))?.split('=')[1];
  const signature = parts.find((p) => p.startsWith('v1='))?.split('=')[1];

  if (!timestamp || !signature) return false;

  // Enforce 5-minute replay prevention window
  const now = Math.floor(Date.now() / 1000);
  if (Math.abs(now - parseInt(timestamp, 10)) > 300) return false;

  // Compute expected HMAC
  const signedData = \`\${timestamp}.\${rawPayload}\`;
  const expected = crypto
    .createHmac('sha256', webhookSecret)
    .update(signedData)
    .digest('hex');

  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
}`,
    },
    {
      language: "Python",
      code: `import hmac
import hashlib
import time

def verify_nexcheck_webhook(raw_payload: str, signature_header: str, secret: str) -> bool:
    pairs = dict(item.split("=") for item in signature_header.split(","))
    timestamp = pairs.get("t")
    signature = pairs.get("v1")

    if not timestamp or not signature:
        return False

    # Prevent replay attacks (> 5 min old)
    if abs(time.time() - int(timestamp)) > 300:
        return False

    signed_payload = f"{timestamp}.{raw_payload}".encode("utf-8")
    expected = hmac.new(secret.encode("utf-8"), signed_payload, hashlib.sha256).hexdigest()

    return hmac.compare_digest(signature, expected)`,
    },
  ];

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
            { label: "Webhooks" },
          ]}
        />

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Navigation Sidebar */}
          <DocSidebar />

          {/* Main Content Area */}
          <main className="flex-1 w-full space-y-10">
            {/* Header Box */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#155EEF] text-xs font-semibold mb-3">
                <Webhook className="w-3.5 h-3.5" />
                <span>Asynchronous Event Infrastructure</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#10234A] tracking-tight mb-2">
                Webhooks Overview &amp; Event Reference
              </h1>
              <p className="text-sm text-slate-600">
                Receive real-time notifications when identity verifications resolve, fraud scores escalate, or bank switches change health states.
              </p>
            </div>

            {/* How Webhooks Work In 3 Steps */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-[#10234A]">Webhook Delivery Guarantees</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 rounded-2xl bg-[#F5F8FF] border border-blue-100 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#155EEF]">
                    HMAC-SHA256 Signing
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Every message is sealed with a cryptographic signature header using your secret key.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F5F8FF] border border-blue-100 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#155EEF]">
                    Replay Attack Guard
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Unix timestamp in header ensures events older than 5 minutes can be safely discarded.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F5F8FF] border border-blue-100 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#155EEF]">
                    72-Hour Retry Backoff
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Non-2xx responses trigger exponential retries at 15m, 1h, 6h, and 24h intervals.
                  </p>
                </div>
              </div>
            </div>

            {/* Signature Verification Code Box */}
            <section className="space-y-4">
              <div>
                <h2 className="text-2xl font-bold text-[#10234A]">Verifying Signatures</h2>
                <p className="text-sm text-slate-600 mt-1">
                  Implement signature checks on your receiving endpoint before evaluating event bodies.
                </p>
              </div>

              <CodePreview
                snippets={signatureVerificationSnippet}
                title="Webhook Signature Verification Function"
                badge="HMAC-SHA256"
              />
            </section>

            {/* Webhook Events Catalog */}
            <section className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-[#10234A]">Supported Event Types</h2>
                <p className="text-sm text-slate-600 mt-1">
                  Review sample payloads for all asynchronous notifications.
                </p>
              </div>

              <div className="space-y-6">
                {WEBHOOK_EVENTS.map((evt, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <div className="inline-block px-2.5 py-1 rounded-lg bg-blue-50 text-[#155EEF] font-mono text-xs font-bold border border-blue-200">
                          {evt.event}
                        </div>
                        <p className="text-xs text-slate-600 mt-2">{evt.description}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(`webhook-${idx}`, evt.payload)}
                        className="flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        {copiedId === `webhook-${idx}` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Payload</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="rounded-xl overflow-hidden bg-[#071322] border border-slate-800 p-4 font-mono text-xs text-slate-200">
                      <pre className="overflow-x-auto">
                        <code>{evt.payload}</code>
                      </pre>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
