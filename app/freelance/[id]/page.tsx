"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Clock, ExternalLink, Users } from "lucide-react";
import { FreelanceProject } from "@/types/job";
import { formatRelativeDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function FreelanceDetailPage() {
  const params = useParams<{ id: string }>();
  const projectId = decodeURIComponent(params.id);

  const { data, isLoading } = useQuery<{ projects: FreelanceProject[] }>({
    queryKey: ["freelance-detail", projectId],
    queryFn: async () => {
      const includeMarketplace = projectId.startsWith("freelancer-")
        ? "true"
        : "false";
      const res = await fetch(
        `/api/freelance?includeMarketplace=${includeMarketplace}`
      );
      if (!res.ok) throw new Error("Failed to fetch project");
      return res.json();
    },
  });

  const project = data?.projects.find((p) => p.id === projectId);

  if (isLoading) {
    return <Skeleton className="h-64 max-w-3xl rounded-xl" />;
  }

  if (!project) {
    return (
      <Card className="p-8 max-w-2xl space-y-3">
        <h1 className="text-lg font-bold">Freelance project not found</h1>
        <p className="text-sm text-slate-500">
          This project may have closed or fallen outside the latest active search batch.
        </p>
        <Link href="/freelance">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4" />
            Back to Freelance Finder
          </Button>
        </Link>
      </Card>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link
        href="/freelance"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-orange-600 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Freelance Projects
      </Link>

      <Card className="p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            {project.title}
          </h1>
          <Badge variant="purple">{project.budgetType}</Badge>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
          {project.budgetMin != null && (
            <span className="font-semibold text-emerald-600">
              Budget: {project.budgetMin}–{project.budgetMax} {project.currency}
            </span>
          )}
          {project.bidCount != null && (
            <span className="inline-flex items-center gap-1">
              <Users className="h-4 w-4" />
              {project.bidCount} proposals
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Clock className="h-4 w-4" />
            Posted {formatRelativeDate(project.postedAt)}
          </span>
          <Badge variant="default">Source: {project.source}</Badge>
        </div>

        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {project.description}
        </p>

        {project.skills.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.skills.map((s) => (
              <Badge key={s} variant="secondary">
                {s}
              </Badge>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-2 pt-2">
          <a
            href={project.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button>
              Submit Proposal on {project.source}
              <ExternalLink className="h-4 w-4" />
            </Button>
          </a>
        </div>
      </Card>
    </div>
  );
}
