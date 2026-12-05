"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Check,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { useAppStore } from "@/components/providers";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

const profileSchema = z.object({
  name: z.string().min(2),
  title: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  linkedinUrl: z.string().url(),
  githubUrl: z.string().url(),
  portfolioUrl: z.string().url(),
  currentCompany: z.string().min(2),
  skills: z.string().min(2),
  preferredTechnologies: z.string().min(2),
  yearsOfExperience: z.coerce.number().min(0).max(40),
  preferredLocation: z.string().min(2),
  preferredCountry: z.string().min(2),
  expectedSalary: z.coerce.number().min(0),
  salaryCurrency: z.string().min(3),
  remotePreference: z.enum(["Any", "Remote", "Hybrid", "On-site"]),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const { profile, updateProfile, showToast } = useAppStore();
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema) as never,
    defaultValues: {
      name: profile.name,
      title: profile.title,
      email: profile.email,
      phone: profile.phone,
      linkedinUrl: profile.linkedinUrl,
      githubUrl: profile.githubUrl,
      portfolioUrl: profile.portfolioUrl,
      currentCompany: profile.currentCompany,
      skills: profile.skills.join(", "),
      preferredTechnologies: profile.preferredTechnologies.join(", "),
      yearsOfExperience: profile.yearsOfExperience,
      preferredLocation: profile.preferredLocation,
      preferredCountry: profile.preferredCountry,
      expectedSalary: profile.expectedSalary,
      salaryCurrency: profile.salaryCurrency,
      remotePreference: profile.remotePreference,
    },
  });

  const onSubmit = async (values: ProfileFormValues) => {
    setSaving(true);
    try {
      updateProfile({
        ...profile,
        ...values,
        skills: values.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        preferredTechnologies: values.preferredTechnologies
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      setSaved(true);
      showToast("🎉 Profile updated successfully!", "success", "profile-save");
      setTimeout(() => setSaved(false), 2500);
    } catch {
      showToast("❌ Something went wrong. Please try again.", "error", "profile-err");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Candidate Profile &amp; Resume Kit
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Your static account details, attached ATS CV, and Smart Match scoring criteria.
        </p>
      </div>

      {/* Candidate Summary & Resume Card */}
      <Card className="p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {profile.name}
            </h2>
            <p className="text-sm font-medium text-orange-600 dark:text-amber-400">
              {profile.title}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {profile.preferredLocation}
              </span>
              <span className="inline-flex items-center gap-1">
                <Mail className="h-3.5 w-3.5" />
                {profile.email}
              </span>
              <span className="inline-flex items-center gap-1">
                <Phone className="h-3.5 w-3.5" />
                {profile.phone}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={profile.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="sm">
                Portfolio <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="sm">
                LinkedIn <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="sm">
                GitHub <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </a>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {profile.summary}
        </p>

        <div className="text-xs text-slate-500">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            Education:
          </span>{" "}
          {profile.education}
        </div>

        {/* Attached PDF Resume */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                  {profile.resumeFileName}
                </span>
                <Badge variant="success">Default Apply CV</Badge>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Automatically attached in the Quick Apply Kit whenever you apply for a job.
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
                Preview PDF
              </Button>
            </a>
            <a
              href={`${profile.resumeUrl}${profile.resumeUrl.includes("?") ? "&" : "?"}download=1`}
              download={profile.resumeFileName}
            >
              <Button size="sm">
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </Button>
            </a>
          </div>
        </div>
      </Card>

      {/* Editable Form */}
      <Card className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Edit Account &amp; Smart Match Preferences
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium">Full Name</label>
              <Input {...register("name")} />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
              )}
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Target Role</label>
              <Input {...register("title")} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium">Email</label>
              <Input {...register("email")} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Phone</label>
              <Input {...register("phone")} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Current Company</label>
              <Input {...register("currentCompany")} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium">Portfolio URL</label>
              <Input {...register("portfolioUrl")} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">LinkedIn URL</label>
              <Input {...register("linkedinUrl")} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">GitHub URL</label>
              <Input {...register("githubUrl")} />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium">
              Skills (comma-separated)
            </label>
            <Input {...register("skills")} />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium">
              Preferred Technologies (comma-separated)
            </label>
            <Input {...register("preferredTechnologies")} />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium">
                Years of Experience
              </label>
              <Input type="number" {...register("yearsOfExperience")} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">
                Preferred Location
              </label>
              <Input {...register("preferredLocation")} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">
                Preferred Country
              </label>
              <Input {...register("preferredCountry")} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium">
                Expected Annual Salary
              </label>
              <Input type="number" {...register("expectedSalary")} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Currency</label>
              <Select {...register("salaryCurrency")}>
                <option value="INR">INR</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
              </Select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">
                Remote Preference
              </label>
              <Select {...register("remotePreference")}>
                <option value="Any">Any</option>
                <option value="Remote">Remote Only</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </Select>
            </div>
          </div>

          <Button type="submit" loading={saving}>
            {saved ? (
              <>
                <Check className="h-4 w-4" />
                Profile Updated!
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Save Profile &amp; Match Settings
              </>
            )}
          </Button>
        </form>
      </Card>
    </div>
  );
}
