"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Sparkles,
  X,
} from "lucide-react";
import { UnifiedJob } from "@/types/job";
import { useAppStore } from "./providers";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

interface ApplyKitModalProps {
  job: UnifiedJob;
  open: boolean;
  onClose: () => void;
}

export function ApplyKitModal({ job, open, onClose }: ApplyKitModalProps) {
  const { profile, upsertApplication, showToast } = useAppStore();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!open) return null;

  const coverNote = `Hi ${job.company} Hiring Team,

I am writing to apply for the ${job.title} position. I am a Frontend Developer based in ${profile.preferredLocation} with ${profile.yearsOfExperience} years of experience specializing in React.js, Next.js (App Router & Pages Router), TypeScript, Tailwind CSS, and Technical SEO.

At ${profile.currentCompany}, I have engineered scalable OTT and enterprise web platforms, implemented dynamic metadata/Open Graph/Schema SEO, integrated Razorpay subscription checkout flows, and built role-based admin dashboards.

Portfolio: ${profile.portfolioUrl}
GitHub: ${profile.githubUrl}
LinkedIn: ${profile.linkedinUrl}

Best regards,
${profile.name}
${profile.phone} | ${profile.email}`;

  const fields = [
    { key: "name", label: "Full Name", value: profile.name },
    { key: "email", label: "Email", value: profile.email },
    { key: "phone", label: "Phone", value: profile.phone },
    { key: "location", label: "Location", value: profile.preferredLocation },
    {
      key: "exp",
      label: "Experience",
      value: `${profile.yearsOfExperience} Years`,
    },
    { key: "company", label: "Current Company", value: profile.currentCompany },
    { key: "portfolio", label: "Portfolio", value: profile.portfolioUrl },
    { key: "linkedin", label: "LinkedIn", value: profile.linkedinUrl },
    { key: "github", label: "GitHub", value: profile.githubUrl },
  ];

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleProceedToApply = () => {
    upsertApplication(
      job,
      "Applied",
      `Applied with ${profile.resumeFileName}`
    );
    showToast("🚀 Application logged! Good luck!", "success", `apply-${job.id}`);
    window.open(job.applyUrl, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-xs">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#F3E8DD] bg-white p-6 shadow-xl animate-modal-pop dark:border-stone-800 dark:bg-stone-900">
        <div className="flex items-start justify-between gap-3 border-b border-[#F3E8DD] pb-4 dark:border-stone-800">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-orange-600" />
              <span className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                sunil.dev • Auto-Fill &amp; Resume Apply Kit
              </span>
            </div>
            <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              {job.title} — {job.company}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Attached Resume */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-900 dark:bg-emerald-950/30">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                  {profile.resumeFileName}
                </span>
                <Badge variant="success">Auto-Attached</Badge>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                ATS-ready A4 PDF • Selectable text &amp; clickable project links
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="sm">
                Preview
              </Button>
            </a>
            <a
              href={`${profile.resumeUrl}${profile.resumeUrl.includes("?") ? "&" : "?"}download=1`}
              download={profile.resumeFileName}
            >
              <Button variant="secondary" size="sm">
                <Download className="h-3.5 w-3.5" />
                Download CV
              </Button>
            </a>
          </div>
        </div>

        {/* Pre-filled Profile Fields */}
        <div className="mt-4 space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Pre-filled Application Fields (1-Click Copy)
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {fields.map((f) => (
              <div
                key={f.key}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-medium uppercase text-slate-400">
                    {f.label}
                  </div>
                  <div className="truncate text-xs font-medium text-slate-800 dark:text-slate-200">
                    {f.value}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(f.key, f.value)}
                  className="shrink-0 rounded p-1 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                  title={`Copy ${f.label}`}
                >
                  {copiedKey === f.key ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Tailored Cover Note */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Tailored Cover Note
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleCopy("cover", coverNote)}
            >
              {copiedKey === "cover" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Cover Note
                </>
              )}
            </Button>
          </div>
          <textarea
            readOnly
            rows={6}
            value={coverNote}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <p className="text-[11px] text-slate-500">
            External employer forms open in a new tab. Clicking below logs this job as Applied with your CV attached.
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleProceedToApply}>
              Open Application &amp; Mark Applied
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
