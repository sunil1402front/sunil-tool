module.exports=[(()=>{"use strict";return["[project]/app/api/freelance/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$freelancer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/freelancer.ts [app-route] (ecmascript)");
;
;
async function GET(req) {
    const q = req.nextUrl.searchParams.get("q") || "react nextjs frontend typescript";
    const budgetType = req.nextUrl.searchParams.get("budgetType") || "all";
    const minBudget = Number(req.nextUrl.searchParams.get("minBudget") || "0");
    try {
        let projects = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$freelancer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchFreelancerProjects"])(q);
        if (budgetType !== "all") {
            projects = projects.filter((p)=>p.budgetType.toLowerCase() === budgetType.toLowerCase());
        }
        if (minBudget > 0) {
            projects = projects.filter((p)=>(p.budgetMax ?? p.budgetMin ?? 0) >= minBudget);
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            projects,
            total: projects.length,
            lastSyncedAt: new Date().toISOString(),
            externalPlatforms: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$freelancer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["EXTERNAL_FREELANCE_PLATFORMS"].map((p)=>({
                    id: p.id,
                    name: p.name,
                    apiStatus: p.apiStatus,
                    description: p.description,
                    searchUrl: p.buildSearchUrl(q)
                }))
        });
    } catch (err) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            projects: [],
            total: 0,
            lastSyncedAt: new Date().toISOString(),
            error: err instanceof Error ? err.message : "Failed to fetch Freelancer.com projects",
            externalPlatforms: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$freelancer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["EXTERNAL_FREELANCE_PLATFORMS"].map((p)=>({
                    id: p.id,
                    name: p.name,
                    apiStatus: p.apiStatus,
                    description: p.description,
                    searchUrl: p.buildSearchUrl(q)
                }))
        }, {
            status: 200
        });
    }
}
}),"[project]/lib/adapters/freelancer.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "EXTERNAL_FREELANCE_PLATFORMS",
    ()=>EXTERNAL_FREELANCE_PLATFORMS,
    "fetchFreelancerProjects",
    ()=>fetchFreelancerProjects
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/helpers.ts [app-route] (ecmascript)");
;
async function fetchFreelancerProjects(query = "react nextjs frontend typescript") {
    const url = `https://www.freelancer.com/api/projects/0.1/projects/active/?limit=35&query=${encodeURIComponent(query)}&job_details=true&compact=true`;
    const res = await fetch(url, {
        headers: {
            "User-Agent": "DevJobsFinder/1.0"
        },
        signal: AbortSignal.timeout(10000),
        next: {
            revalidate: 600
        }
    });
    if (!res.ok) {
        throw new Error(`Freelancer API returned HTTP ${res.status}`);
    }
    const data = await res.json();
    return (data.result?.projects ?? []).map((p)=>{
        const projectUrl = p.seo_url ? `https://www.freelancer.com/projects/${p.seo_url}` : `https://www.freelancer.com/projects/${p.id}`;
        const desc = p.preview_description || "";
        const rawSkills = (p.jobs ?? []).map((j)=>j.name || "").filter(Boolean);
        return {
            id: `freelancer-${p.id}`,
            title: p.title,
            budgetMin: p.budget?.minimum ?? null,
            budgetMax: p.budget?.maximum ?? null,
            currency: p.currency?.code || "USD",
            budgetType: p.type === "hourly" ? "Hourly" : "Fixed",
            skills: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSkills"])(`${p.title} ${desc}`, rawSkills),
            description: desc,
            country: "Worldwide",
            postedAt: p.time_submitted ? new Date(p.time_submitted * 1000).toISOString() : new Date().toISOString(),
            source: "Freelancer.com",
            projectUrl,
            applyUrl: projectUrl,
            bidCount: p.bid_stats?.bid_count ?? null
        };
    });
}
const EXTERNAL_FREELANCE_PLATFORMS = [
    {
        id: "upwork",
        name: "Upwork",
        apiStatus: "OAuth Partner API only (no unauthenticated public feed) — verified search link",
        description: "Global marketplace for React, Next.js, TypeScript, and full-stack contracts.",
        buildSearchUrl: (kw)=>`https://www.upwork.com/nx/search/jobs/?q=${encodeURIComponent(kw)}&sort=recency`
    },
    {
        id: "peopleperhour",
        name: "PeoplePerHour",
        apiStatus: "No public unauthenticated API — verified search link",
        description: "UK & global freelance marketplace for fixed-price and hourly web projects.",
        buildSearchUrl: (kw)=>`https://www.peopleperhour.com/freelance-jobs?q=${encodeURIComponent(kw)}`
    },
    {
        id: "guru",
        name: "Guru",
        apiStatus: "No public unauthenticated API — verified search link",
        description: "Freelance platform for web development, UI, and software engineering.",
        buildSearchUrl: (kw)=>`https://www.guru.com/d/jobs/q/${encodeURIComponent(kw)}/`
    },
    {
        id: "contra",
        name: "Contra",
        apiStatus: "No public unauthenticated API — verified search link",
        description: "Commission-free independent network for frontend & product engineers.",
        buildSearchUrl: (kw)=>`https://contra.com/search/projects?q=${encodeURIComponent(kw)}`
    },
    {
        id: "fiverr",
        name: "Fiverr",
        apiStatus: "No public buyer-request API — verified search link",
        description: "Marketplace for React, Next.js, landing pages, and bug-fixing gigs.",
        buildSearchUrl: (kw)=>`https://www.fiverr.com/search/gigs?query=${encodeURIComponent(kw)}`
    },
    {
        id: "toptal",
        name: "Toptal",
        apiStatus: "Vetted talent network (no public job API) — verified portal link",
        description: "Exclusive network for senior React, TypeScript, and frontend engineers.",
        buildSearchUrl: ()=>`https://www.toptal.com/freelance-jobs/developers/react`
    },
    {
        id: "wellfound",
        name: "Wellfound (AngelList)",
        apiStatus: "No public unauthenticated API — verified search link",
        description: "Startup remote, contract, and full-time roles worldwide and in India.",
        buildSearchUrl: (kw)=>`https://wellfound.com/jobs?q=${encodeURIComponent(kw)}`
    }
];
}),"[project]/lib/adapters/helpers.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "classifyRemoteScope",
    ()=>classifyRemoteScope,
    "extractSkills",
    ()=>extractSkills,
    "inferExperience",
    ()=>inferExperience,
    "normalizeJobType",
    ()=>normalizeJobType
]);
const KNOWN_SKILLS = [
    "React",
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "HTML",
    "CSS",
    "Node.js",
    "GraphQL",
    "Redux",
    "Zustand",
    "TanStack Query",
    "Vue.js",
    "Angular",
    "REST API",
    "PostgreSQL",
    "Prisma",
    "MongoDB",
    "Docker",
    "AWS",
    "Git",
    "Figma",
    "Python",
    "Go",
    "Java",
    "Flutter",
    "React Native",
    "AI/ML",
    "DevOps",
    "Kubernetes",
    "Shopify",
    "PHP",
    "Laravel"
];
function extractSkills(text, existingTags = []) {
    const found = new Set();
    for (const tag of existingTags){
        const clean = tag.trim();
        if (clean && clean.length <= 24) found.add(clean);
    }
    const lower = text.toLowerCase();
    for (const skill of KNOWN_SKILLS){
        const escaped = skill.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const regex = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i");
        if (regex.test(lower)) {
            found.add(skill);
        }
    }
    return Array.from(found).slice(0, 10);
}
function inferExperience(title, description = "") {
    const combined = `${title} ${description.slice(0, 500)}`.toLowerCase();
    if (combined.includes("senior") || combined.includes("sr.") || combined.includes("staff") || combined.includes("principal") || combined.includes("lead")) {
        return "Senior (5+ yrs)";
    }
    if (combined.includes("intern") || combined.includes("internship")) {
        return "Internship";
    }
    if (combined.includes("junior") || combined.includes("jr.") || combined.includes("entry") || combined.includes("fresher") || combined.includes("0-2") || combined.includes("1-2")) {
        return "Junior (0-2 yrs)";
    }
    return "Mid-Level (2-5 yrs)";
}
function normalizeJobType(raw) {
    const lower = (raw || "").toLowerCase();
    if (lower.includes("intern")) return "Internship";
    if (lower.includes("freelance")) return "Freelance";
    if (lower.includes("contract")) return "Contract";
    if (lower.includes("part")) return "Part-time";
    return "Full-time";
}
function classifyRemoteScope(location, isRemote) {
    const lower = (location || "").toLowerCase();
    if (!isRemote && !lower.includes("remote")) {
        return {
            workMode: lower.includes("hybrid") ? "Hybrid" : "On-site",
            remoteScope: "On-site/Hybrid"
        };
    }
    if (!lower || lower.includes("worldwide") || lower.includes("anywhere") || lower.includes("global") || lower === "remote") {
        return {
            workMode: "Remote",
            remoteScope: "Worldwide"
        };
    }
    if (lower.includes("timezone") || lower.includes("utc") || lower.includes("est") || lower.includes("pst") || lower.includes("cet") || lower.includes("ist") || lower.includes("emea") || lower.includes("apac")) {
        return {
            workMode: "Remote",
            remoteScope: "Timezone-specific"
        };
    }
    if (lower.includes("us only") || lower.includes("usa only") || lower.includes("uk only") || lower.includes("only")) {
        return {
            workMode: "Remote",
            remoteScope: "Location-restricted"
        };
    }
    return {
        workMode: "Remote",
        remoteScope: "Country-specific"
    };
}
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1mtegiqq87aiu._.js.map