import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireApiSession } from "@/lib/auth/server";
import { syncAllJobs } from "@/lib/jobs-sync";
import {
  getAllManagedCompanies,
  removeManagedCompany,
  upsertManagedCompany,
  verifySingleCompanyCareerPage,
} from "@/lib/job-sources/ats/career-crawler";
import { slugify } from "@/lib/utils";

const companySchema = z.object({
  name: z.string().min(2),
  industry: z.string().min(2),
  headquarters: z.string().min(2),
  indiaHubs: z.array(z.string()).default([]),
  isGujaratBased: z.boolean().default(true),
  website: z.string().url(),
  careersUrl: z.string().url(),
  atsType: z
    .enum(["greenhouse", "lever", "ashby", "smartrecruiters", "none"])
    .default("none"),
  atsToken: z.string().optional(),
  description: z.string().default(""),
  techStack: z.array(z.string()).default([]),
});

export async function GET() {
  const unauthorized = await requireApiSession();
  if (unauthorized) return unauthorized;

  const { jobs, lastSyncedAt } = await syncAllJobs();
    const companies = getAllManagedCompanies().map((c) => {
      const companyJobs = jobs.filter(
        (j) =>
          j.company.toLowerCase() === c.name.toLowerCase() ||
          j.id.startsWith(`gh-${c.slug}-`) ||
        j.id.startsWith(`lever-${c.slug}-`) ||
        j.id.startsWith(`ashby-${c.slug}-`) ||
        j.id.startsWith(`career-${c.slug}-`)
      );
      const frontendCount = companyJobs.filter((j) =>
        /frontend|front-end|react|next|ui|javascript|typescript/i.test(j.title)
      ).length;

      return {
        ...c,
        openPositionsCount: companyJobs.length,
        frontendPositionsCount: frontendCount,
        lastCheckedAt: c.lastCheckedAt || lastSyncedAt,
      };
    });

    return NextResponse.json({
      companies,
      lastSyncedAt,
    });
  }

export async function POST(req: NextRequest) {
    const unauthorized = await requireApiSession();
    if (unauthorized) return unauthorized;

    try {
      const body = await req.json();
      const parsed = companySchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: "Invalid company data", details: parsed.error.flatten() },
          { status: 400 }
        );
      }

      const slug = slugify(parsed.data.name);
      const created = upsertManagedCompany({
        ...parsed.data,
        slug,
        careerCheckStatus: "unchecked",
      });

      return NextResponse.json({ company: created }, { status: 201 });
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Failed to add company" },
        { status: 500 }
      );
    }
  }

  export async function PATCH(req: NextRequest) {
    const unauthorized = await requireApiSession();
    if (unauthorized) return unauthorized;

    try {
      const body = (await req.json()) as {
        action?: string;
        slug?: string;
        careersUrl?: string;
        industry?: string;
      };
      if (!body.slug) {
        return NextResponse.json({ error: "slug is required" }, { status: 400 });
      }

      if (body.action === "verify") {
        const result = await verifySingleCompanyCareerPage(body.slug);
        return NextResponse.json(result);
      }

      const existing = getAllManagedCompanies().find((c) => c.slug === body.slug);
      if (!existing) {
        return NextResponse.json({ error: "Company not found" }, { status: 404 });
      }

      const updated = upsertManagedCompany({
        ...existing,
        careersUrl: body.careersUrl || existing.careersUrl,
        industry: body.industry || existing.industry,
      });
      return NextResponse.json({ company: updated });
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Failed to update company" },
        { status: 500 }
      );
    }
  }

  export async function DELETE(req: NextRequest) {
    const unauthorized = await requireApiSession();
    if (unauthorized) return unauthorized;

    const slug = req.nextUrl.searchParams.get("slug");
    if (!slug) {
      return NextResponse.json({ error: "slug is required" }, { status: 400 });
    }
    const removed = removeManagedCompany(slug);
    return NextResponse.json({ removed, slug });
  }
