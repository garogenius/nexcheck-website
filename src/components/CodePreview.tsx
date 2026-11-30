"use client";

import React, { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

interface CodeSnippet {
  language: string;
  code: string;
  filename?: string;
}

interface CodePreviewProps {
  snippets: CodeSnippet[];
  title?: string;
  badge?: string;
}

export function CodePreview({ snippets, title, badge }: CodePreviewProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentSnippet = snippets[activeTab] || snippets[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#071322] shadow-2xl">
      {/* Code Window Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0A1A2E] border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          {/* Window control dots */}
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>

          {title && (
            <span className="text-xs font-mono text-slate-400 pl-2 border-l border-slate-700">
              {title}
            </span>
          )}

          {badge && (
            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-500/20 text-cyan-400 border border-cyan-500/30">
              {badge}
            </span>
          )}
        </div>

        {/* Language Tabs & Copy Button */}
        <div className="flex items-center gap-2">
          {snippets.length > 1 && (
            <div className="flex items-center bg-[#071322] p-1 rounded-lg border border-slate-800">
              {snippets.map((snip, idx) => (
                <button
                  key={snip.language}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                    activeTab === idx
                      ? "bg-[#155EEF] text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {snip.language}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 rounded-lg transition-colors border border-slate-700"
            aria-label="Copy code to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Display Area */}
      <div className="p-4 sm:p-5 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed text-slate-200">
        <pre className="selection:bg-blue-600 selection:text-white">
          <code>{currentSnippet.code}</code>
        </pre>
      </div>

      {/* Code Window Footer */}
      <div className="px-4 py-2 bg-[#050E1A] border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500 font-mono">
        <div className="flex items-center gap-2">
          <Terminal className="w-3 h-3 text-cyan-400" />
          <span>NexCheck Secure API Gateway v2.4</span>
        </div>
        <div>TLS 1.3 • HMAC-SHA256 Signed</div>
      </div>
    </div>
  );
}
