module.exports=[(()=>{"use strict";return["[project]/app/api/jobs/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .object>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .string>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .coerce>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .enum>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$jobs$2d$sync$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/jobs-sync.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$search$2f$query$2d$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/job-sources/search/query-engine.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$search$2f$location$2d$matcher$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/job-sources/search/location-matcher.ts [app-route] (ecmascript)");
;
;
;
;
;
const querySchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    q: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    keywords: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    tech: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    country: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    state: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    city: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    workMode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    jobType: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    experience: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    company: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    source: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    currency: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    salaryMin: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().optional(),
    datePosted: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "all",
        "24h",
        "7d",
        "30d"
    ]).optional(),
    remoteOnly: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    worldwideRemote: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    visaSponsorship: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    directCompany: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    sort: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "latest",
        "oldest",
        "salary_high",
        "salary_low",
        "relevant"
    ]).optional(),
    page: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().min(1).default(1),
    limit: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().min(1).max(100).default(24)
});
function matchesDateFilter(postedAt, filter) {
    if (!filter || filter === "all") return true;
    const ts = new Date(postedAt).getTime();
    if (Number.isNaN(ts)) return true;
    const now = Date.now();
    if (filter === "24h") return now - ts <= 24 * 60 * 60 * 1000;
    if (filter === "7d") return now - ts <= 7 * 24 * 60 * 60 * 1000;
    if (filter === "30d") return now - ts <= 30 * 24 * 60 * 60 * 1000;
    return true;
}
async function GET(req) {
    try {
        const rawParams = Object.fromEntries(req.nextUrl.searchParams.entries());
        const parsed = querySchema.safeParse(rawParams);
        if (!parsed.success) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Invalid query parameters",
                details: parsed.error.flatten()
            }, {
                status: 400
            });
        }
        const params = parsed.data;
        const { jobs, sources, lastSyncedAt } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$jobs$2d$sync$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["syncAllJobs"])();
        // Never show expired jobs as active
        let filtered = jobs.filter((j)=>j.status !== "expired");
        const scoreMap = new Map();
        if (params.q) {
            const parsedQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$search$2f$query$2d$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["parseSearchQuery"])(params.q);
            const scored = [];
            for (const j of filtered){
                const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$search$2f$query$2d$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["scoreGujaratFirstRelevance"])(j, parsedQuery);
                if (s >= 0) {
                    scoreMap.set(j.id, s);
                    scored.push(j);
                }
            }
            filtered = scored;
        }
        if (params.keywords) {
            const kwList = params.keywords.split(",").map((k)=>k.trim().toLowerCase()).filter(Boolean);
            if (kwList.length > 0) {
                filtered = filtered.filter((j)=>{
                    const hay = `${j.title} ${j.skills.join(" ")} ${j.description.slice(0, 400)}`.toLowerCase();
                    return kwList.some((kw)=>hay.includes(kw));
                });
            }
        }
        if (params.tech) {
            const t = params.tech.toLowerCase();
            filtered = filtered.filter((j)=>j.skills.some((s)=>s.toLowerCase().includes(t)) || j.title.toLowerCase().includes(t));
        }
        if (params.country && params.country !== "all") {
            const c = params.country.toLowerCase();
            filtered = filtered.filter((j)=>j.country.toLowerCase() === c || j.location.toLowerCase().includes(c));
        }
        if (params.state && params.state !== "all") {
            filtered = filtered.filter((j)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$search$2f$location$2d$matcher$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["matchesStateFilter"])(j, params.state));
        }
        if (params.city && params.city !== "all") {
            filtered = filtered.filter((j)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$search$2f$location$2d$matcher$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["matchesCityFilter"])(j, params.city));
        }
        if (params.workMode && params.workMode !== "all") {
            filtered = filtered.filter((j)=>j.workMode.toLowerCase() === params.workMode.toLowerCase());
        }
        if (params.jobType && params.jobType !== "all") {
            filtered = filtered.filter((j)=>j.jobType.toLowerCase() === params.jobType.toLowerCase());
        }
        if (params.experience && params.experience !== "all") {
            const exp = params.experience.toLowerCase();
            filtered = filtered.filter((j)=>j.experience.toLowerCase().includes(exp));
        }
        if (params.company) {
            const comp = params.company.toLowerCase();
            filtered = filtered.filter((j)=>j.company.toLowerCase().includes(comp));
        }
        if (params.source && params.source !== "all") {
            const src = params.source.toLowerCase();
            filtered = filtered.filter((j)=>j.source.toLowerCase().includes(src));
        }
        if (params.currency && params.currency !== "all") {
            filtered = filtered.filter((j)=>j.currency.toUpperCase() === params.currency.toUpperCase());
        }
        if (params.salaryMin != null && params.salaryMin > 0) {
            filtered = filtered.filter((j)=>(j.salaryMax ?? j.salaryMin ?? 0) >= params.salaryMin);
        }
        if (params.datePosted && params.datePosted !== "all") {
            filtered = filtered.filter((j)=>matchesDateFilter(j.postedAt, params.datePosted));
        }
        if (params.remoteOnly === "true") {
            filtered = filtered.filter((j)=>j.isRemote || j.workMode === "Remote");
        }
        if (params.worldwideRemote === "true") {
            filtered = filtered.filter((j)=>j.isRemote && (j.remoteScope === "Worldwide" || j.country === "Worldwide" || j.country === "India"));
        }
        if (params.visaSponsorship === "true") {
            filtered = filtered.filter((j)=>Boolean(j.visaSponsorship));
        }
        if (params.directCompany === "true") {
            filtered = filtered.filter((j)=>Boolean(j.isDirectCompany));
        }
        // Sorting
        const sort = params.sort || "latest";
        const sorters = {
            latest: (a, b)=>new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime(),
            oldest: (a, b)=>new Date(a.postedAt).getTime() - new Date(b.postedAt).getTime(),
            salary_high: (a, b)=>(b.salaryMax ?? b.salaryMin ?? -1) - (a.salaryMax ?? a.salaryMin ?? -1),
            salary_low: (a, b)=>(a.salaryMin ?? a.salaryMax ?? Number.MAX_SAFE_INTEGER) - (b.salaryMin ?? b.salaryMax ?? Number.MAX_SAFE_INTEGER),
            relevant: (a, b)=>{
                const sa = scoreMap.get(a.id) ?? 0;
                const sb = scoreMap.get(b.id) ?? 0;
                if (sb !== sa) return sb - sa;
                const aDirect = a.isDirectCompany ? 1 : 0;
                const bDirect = b.isDirectCompany ? 1 : 0;
                if (bDirect !== aDirect) return bDirect - aDirect;
                return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime();
            }
        };
        filtered.sort(sorters[sort]);
        const total = filtered.length;
        const totalPages = Math.max(1, Math.ceil(total / params.limit));
        const offset = (params.page - 1) * params.limit;
        const items = filtered.slice(offset, offset + params.limit);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            jobs: items,
            total,
            page: params.page,
            limit: params.limit,
            totalPages,
            lastSyncedAt,
            sources,
            stats: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$jobs$2d$sync$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeDashboardStats"])(jobs)
        });
    } catch (err) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to fetch jobs",
            message: err instanceof Error ? err.message : "Unknown error"
        }, {
            status: 500
        });
    }
}
}),"[project]/lib/adapters/adzuna.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "fetchAdzunaJobs",
    ()=>fetchAdzunaJobs,
    "isAdzunaConfigured",
    ()=>isAdzunaConfigured
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/locations.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/helpers.ts [app-route] (ecmascript)");
;
;
;
function isAdzunaConfigured() {
    return Boolean(process.env.ADZUNA_APP_ID && process.env.ADZUNA_APP_KEY);
}
async function fetchAdzunaJobs() {
    const appId = process.env.ADZUNA_APP_ID;
    const appKey = process.env.ADZUNA_APP_KEY;
    if (!appId || !appKey) {
        return [];
    }
    // Fetch India + US developer jobs when configured
    const countries = [
        {
            code: "in",
            currency: "INR",
            label: "India"
        },
        {
            code: "us",
            currency: "USD",
            label: "United States"
        }
    ];
    const all = [];
    for (const c of countries){
        const url = `https://api.adzuna.com/v1/api/jobs/${c.code}/search/1?app_id=${encodeURIComponent(appId)}&app_key=${encodeURIComponent(appKey)}&results_per_page=25&what=${encodeURIComponent("react frontend nextjs javascript")}`;
        const res = await fetch(url, {
            signal: AbortSignal.timeout(8000),
            next: {
                revalidate: 1800
            }
        });
        if (!res.ok) continue;
        const data = await res.json();
        for (const j of data.results ?? []){
            const locRaw = j.location?.display_name || c.label;
            const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseLocation"])(locRaw);
            const isRem = locRaw.toLowerCase().includes("remote") || j.title.toLowerCase().includes("remote");
            const { workMode, remoteScope } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifyRemoteScope"])(locRaw, isRem);
            const cleanDesc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stripHtml"])(j.description || "");
            all.push({
                id: `adzuna-${c.code}-${j.id}`,
                title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stripHtml"])(j.title),
                company: j.company?.display_name || "Employer",
                location: locRaw,
                country: parsed.country || c.label,
                state: parsed.state,
                city: parsed.city,
                jobType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeJobType"])(j.contract_type),
                workMode,
                remoteScope,
                experience: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["inferExperience"])(j.title, cleanDesc),
                salaryMin: j.salary_min ?? null,
                salaryMax: j.salary_max ?? null,
                currency: c.currency,
                description: cleanDesc,
                skills: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSkills"])(`${j.title} ${cleanDesc}`),
                postedAt: j.created || new Date().toISOString(),
                source: "Adzuna",
                sourceUrl: j.redirect_url,
                applyUrl: j.redirect_url,
                isRemote: isRem,
                isVerified: true
            });
        }
    }
    return all;
}
}),"[project]/lib/adapters/arbeitnow.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "fetchArbeitnowJobs",
    ()=>fetchArbeitnowJobs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/locations.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/helpers.ts [app-route] (ecmascript)");
;
;
;
async function fetchArbeitnowJobs() {
    const res = await fetch("https://www.arbeitnow.com/api/job-board-api?page=1", {
        headers: {
            "User-Agent": "DevJobsFinder/1.0"
        },
        signal: AbortSignal.timeout(10000),
        cache: "no-store"
    });
    if (!res.ok) {
        throw new Error(`Arbeitnow API returned HTTP ${res.status}`);
    }
    const data = await res.json();
    const jobs = (data.data ?? []).slice(0, 60);
    return jobs.map((j)=>{
        const locRaw = j.location || (j.remote ? "Remote" : "Europe");
        const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseLocation"])(locRaw);
        const { workMode, remoteScope } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifyRemoteScope"])(locRaw, Boolean(j.remote));
        const cleanDesc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stripHtml"])(j.description || "");
        const postedIso = j.created_at ? new Date(j.created_at * 1000).toISOString() : new Date().toISOString();
        return {
            id: `arbeitnow-${j.slug}`,
            title: j.title,
            company: j.company_name,
            location: locRaw,
            country: parsed.country,
            state: parsed.state,
            city: parsed.city,
            jobType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeJobType"])(j.job_types?.[0]),
            workMode,
            remoteScope,
            experience: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["inferExperience"])(j.title, cleanDesc),
            salaryMin: null,
            salaryMax: null,
            currency: "EUR",
            description: cleanDesc,
            skills: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSkills"])(`${j.title} ${cleanDesc}`, j.tags || []),
            postedAt: postedIso,
            source: "Arbeitnow",
            sourceUrl: j.url,
            applyUrl: j.url,
            isRemote: Boolean(j.remote),
            isVerified: true,
            visaSponsorship: cleanDesc.toLowerCase().includes("visa")
        };
    });
}
}),"[project]/lib/adapters/ats.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "fetchCompanyAtsJobs",
    ()=>fetchCompanyAtsJobs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$companies$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/companies.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/locations.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/helpers.ts [app-route] (ecmascript)");
;
;
;
;
const DEV_KEYWORDS = [
    "frontend",
    "front-end",
    "front end",
    "react",
    "next.js",
    "nextjs",
    "javascript",
    "typescript",
    "ui ",
    "web developer",
    "full stack",
    "full-stack",
    "fullstack",
    "software engineer",
    "software developer"
];
function isDevRelevant(title) {
    const lower = title.toLowerCase();
    return DEV_KEYWORDS.some((kw)=>lower.includes(kw));
}
async function fetchCompanyAtsJobs() {
    const atsCompanies = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$companies$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["COMPANY_DIRECTORY"].filter((c)=>(c.atsType === "greenhouse" || c.atsType === "lever") && c.atsToken);
    const results = await Promise.allSettled(atsCompanies.map(async (company)=>{
        if (company.atsType === "greenhouse") {
            const res = await fetch(`https://boards-api.greenhouse.io/v1/boards/${company.atsToken}/jobs?content=true`, {
                headers: {
                    "User-Agent": "DevJobsFinder/1.0"
                },
                signal: AbortSignal.timeout(8000),
                cache: "no-store"
            });
            if (!res.ok) return [];
            const data = await res.json();
            return (data.jobs ?? []).filter((j)=>isDevRelevant(j.title)).slice(0, 15).map((j)=>{
                const locRaw = j.location?.name || company.headquarters;
                const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseLocation"])(locRaw);
                const isRem = locRaw.toLowerCase().includes("remote");
                const { workMode, remoteScope } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifyRemoteScope"])(locRaw, isRem);
                const cleanDesc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stripHtml"])(j.content || "");
                return {
                    id: `gh-${company.slug}-${j.id}`,
                    title: j.title,
                    company: company.name,
                    location: locRaw,
                    country: parsed.country,
                    state: parsed.state,
                    city: parsed.city,
                    jobType: "Full-time",
                    workMode,
                    remoteScope,
                    experience: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["inferExperience"])(j.title, cleanDesc),
                    salaryMin: null,
                    salaryMax: null,
                    currency: parsed.isIndia ? "INR" : "USD",
                    description: cleanDesc,
                    skills: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSkills"])(`${j.title} ${cleanDesc}`, company.techStack),
                    postedAt: j.updated_at || new Date().toISOString(),
                    source: `${company.name} Careers (Greenhouse)`,
                    sourceUrl: j.absolute_url,
                    applyUrl: j.absolute_url,
                    isRemote: isRem,
                    isVerified: true,
                    isDirectCompany: true
                };
            });
        }
        if (company.atsType === "lever") {
            const res = await fetch(`https://api.lever.co/v0/postings/${company.atsToken}?mode=json`, {
                headers: {
                    "User-Agent": "DevJobsFinder/1.0"
                },
                signal: AbortSignal.timeout(8000),
                cache: "no-store"
            });
            if (!res.ok) return [];
            const postings = await res.json();
            return postings.filter((p)=>isDevRelevant(p.text)).slice(0, 20).map((p)=>{
                const locRaw = p.categories?.location || company.headquarters;
                const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseLocation"])(locRaw);
                const isRem = locRaw.toLowerCase().includes("remote");
                const { workMode, remoteScope } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifyRemoteScope"])(locRaw, isRem);
                const cleanDesc = p.descriptionPlain || "";
                return {
                    id: `lever-${company.slug}-${p.id}`,
                    title: p.text,
                    company: company.name,
                    location: locRaw,
                    country: parsed.country,
                    state: parsed.state,
                    city: parsed.city,
                    jobType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeJobType"])(p.categories?.commitment),
                    workMode,
                    remoteScope,
                    experience: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["inferExperience"])(p.text, cleanDesc),
                    salaryMin: null,
                    salaryMax: null,
                    currency: parsed.isIndia ? "INR" : "USD",
                    description: cleanDesc,
                    skills: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSkills"])(`${p.text} ${cleanDesc}`, company.techStack),
                    postedAt: p.createdAt ? new Date(p.createdAt).toISOString() : new Date().toISOString(),
                    source: `${company.name} Careers (Lever)`,
                    sourceUrl: p.hostedUrl,
                    applyUrl: p.applyUrl || p.hostedUrl,
                    isRemote: isRem,
                    isVerified: true,
                    isDirectCompany: true
                };
            });
        }
        return [];
    }));
    const jobs = [];
    for (const r of results){
        if (r.status === "fulfilled") {
            jobs.push(...r.value);
        }
    }
    return jobs;
}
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
}),"[project]/lib/adapters/jobicy.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "fetchJobicyJobs",
    ()=>fetchJobicyJobs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/locations.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/helpers.ts [app-route] (ecmascript)");
;
;
;
async function fetchJobicyJobs() {
    const res = await fetch("https://jobicy.com/api/v2/remote-jobs?count=50&industry=dev", {
        headers: {
            "User-Agent": "DevJobsFinder/1.0"
        },
        signal: AbortSignal.timeout(10000),
        next: {
            revalidate: 900
        }
    });
    if (!res.ok) {
        throw new Error(`Jobicy API returned HTTP ${res.status}`);
    }
    const data = await res.json();
    const jobs = data.jobs ?? [];
    return jobs.map((j)=>{
        const locRaw = j.jobGeo || "Anywhere";
        const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseLocation"])(locRaw);
        const { workMode, remoteScope } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifyRemoteScope"])(locRaw, true);
        const cleanDesc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stripHtml"])(j.jobDescription || j.jobExcerpt || "");
        const minSal = j.annualSalaryMin ? Number(j.annualSalaryMin) : null;
        const maxSal = j.annualSalaryMax ? Number(j.annualSalaryMax) : null;
        return {
            id: `jobicy-${j.id}`,
            title: j.jobTitle,
            company: j.companyName,
            companyLogo: j.companyLogo || undefined,
            location: locRaw,
            country: parsed.country,
            state: parsed.state,
            city: parsed.city,
            jobType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeJobType"])(j.jobType?.[0]),
            workMode,
            remoteScope,
            experience: j.jobLevel || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["inferExperience"])(j.jobTitle, cleanDesc),
            salaryMin: minSal && !Number.isNaN(minSal) ? minSal : null,
            salaryMax: maxSal && !Number.isNaN(maxSal) ? maxSal : null,
            currency: j.salaryCurrency || "USD",
            description: cleanDesc,
            skills: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSkills"])(`${j.jobTitle} ${cleanDesc}`),
            postedAt: j.pubDate ? new Date(j.pubDate).toISOString() : new Date().toISOString(),
            source: "Jobicy",
            sourceUrl: j.url,
            applyUrl: j.url,
            isRemote: true,
            isVerified: true
        };
    });
}
}),"[project]/lib/adapters/remoteok.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "fetchRemoteOKJobs",
    ()=>fetchRemoteOKJobs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/locations.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/helpers.ts [app-route] (ecmascript)");
;
;
;
async function fetchRemoteOKJobs() {
    const res = await fetch("https://remoteok.com/api", {
        headers: {
            "User-Agent": "DevJobsFinder/1.0 (https://github.com/devjobs-finder)",
            Accept: "application/json"
        },
        signal: AbortSignal.timeout(10000),
        next: {
            revalidate: 900
        }
    });
    if (!res.ok) {
        throw new Error(`Remote OK API returned HTTP ${res.status}`);
    }
    const raw = await res.json();
    // Element 0 on Remote OK API is a legal notice object without `position`
    const jobs = raw.filter((item)=>Boolean(item.position && item.company)).slice(0, 50);
    return jobs.map((j, idx)=>{
        const locRaw = j.location || "Worldwide";
        const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseLocation"])(locRaw);
        const { workMode, remoteScope } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifyRemoteScope"])(locRaw, true);
        const cleanDesc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stripHtml"])(j.description || "");
        const title = j.position || "Developer";
        const url = j.url || `https://remoteok.com/remote-jobs/${j.slug || j.id}`;
        return {
            id: `remoteok-${j.id || idx}`,
            title,
            company: j.company || "Unknown",
            companyLogo: j.company_logo || undefined,
            location: locRaw,
            country: parsed.country,
            state: parsed.state,
            city: parsed.city,
            jobType: title.toLowerCase().includes("contract") ? "Contract" : "Full-time",
            workMode,
            remoteScope,
            experience: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["inferExperience"])(title, cleanDesc),
            salaryMin: j.salary_min && j.salary_min > 0 ? j.salary_min : null,
            salaryMax: j.salary_max && j.salary_max > 0 ? j.salary_max : null,
            currency: "USD",
            description: cleanDesc,
            skills: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSkills"])(`${title} ${cleanDesc}`, j.tags || []),
            postedAt: j.date ? new Date(j.date).toISOString() : new Date().toISOString(),
            source: "Remote OK",
            sourceUrl: url,
            applyUrl: j.apply_url || url,
            isRemote: true,
            isVerified: true
        };
    });
}
}),"[project]/lib/adapters/remotive.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "fetchRemotiveJobs",
    ()=>fetchRemotiveJobs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/locations.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/helpers.ts [app-route] (ecmascript)");
;
;
;
async function fetchRemotiveJobs() {
    const res = await fetch("https://remotive.com/api/remote-jobs?category=software-dev&limit=60", {
        headers: {
            "User-Agent": "DevJobsFinder/1.0"
        },
        signal: AbortSignal.timeout(10000),
        next: {
            revalidate: 900
        }
    });
    if (!res.ok) {
        throw new Error(`Remotive API returned HTTP ${res.status}`);
    }
    const data = await res.json();
    const jobs = data.jobs ?? [];
    return jobs.map((j)=>{
        const locRaw = j.candidate_required_location || "Worldwide";
        const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseLocation"])(locRaw);
        const { workMode, remoteScope } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifyRemoteScope"])(locRaw, true);
        const cleanDesc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stripHtml"])(j.description || "");
        return {
            id: `remotive-${j.id}`,
            title: j.title,
            company: j.company_name,
            companyLogo: j.company_logo || undefined,
            location: locRaw,
            country: parsed.country,
            state: parsed.state,
            city: parsed.city,
            jobType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeJobType"])(j.job_type),
            workMode,
            remoteScope,
            experience: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["inferExperience"])(j.title, cleanDesc),
            salaryMin: null,
            salaryMax: null,
            currency: "USD",
            description: cleanDesc,
            skills: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSkills"])(`${j.title} ${cleanDesc}`, j.tags || []),
            postedAt: j.publication_date || new Date().toISOString(),
            source: "Remotive",
            sourceUrl: j.url,
            applyUrl: j.url,
            isRemote: true,
            isVerified: true
        };
    });
}
}),"[project]/lib/adapters/themuse.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "fetchTheMuseJobs",
    ()=>fetchTheMuseJobs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/locations.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/helpers.ts [app-route] (ecmascript)");
;
;
;
async function fetchTheMuseJobs() {
    const apiKey = process.env.THEMUSE_API_KEY;
    const base = "https://www.themuse.com/api/public/jobs?category=Software%20Engineering&page=1";
    const url = apiKey ? `${base}&api_key=${encodeURIComponent(apiKey)}` : base;
    const res = await fetch(url, {
        headers: {
            "User-Agent": "DevJobsFinder/1.0",
            Accept: "application/json"
        },
        signal: AbortSignal.timeout(8000),
        next: {
            revalidate: 1800
        }
    });
    if (!res.ok) {
        throw new Error(`The Muse API returned HTTP ${res.status}`);
    }
    const data = await res.json();
    return (data.results ?? []).slice(0, 30).map((j)=>{
        const locRaw = j.locations?.[0]?.name || "Flexible / Remote";
        const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseLocation"])(locRaw);
        const isRem = locRaw.toLowerCase().includes("remote") || locRaw.toLowerCase().includes("flexible");
        const { workMode, remoteScope } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifyRemoteScope"])(locRaw, isRem);
        const cleanDesc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stripHtml"])(j.contents || "");
        const landing = j.refs?.landing_page || `https://www.themuse.com/jobs`;
        return {
            id: `themuse-${j.id}`,
            title: j.name,
            company: j.company?.name || "Company",
            location: locRaw,
            country: parsed.country,
            state: parsed.state,
            city: parsed.city,
            jobType: "Full-time",
            workMode,
            remoteScope,
            experience: j.levels?.[0]?.name || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["inferExperience"])(j.name, cleanDesc),
            salaryMin: null,
            salaryMax: null,
            currency: "USD",
            description: cleanDesc,
            skills: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSkills"])(`${j.name} ${cleanDesc}`),
            postedAt: j.publication_date || new Date().toISOString(),
            source: "The Muse",
            sourceUrl: landing,
            applyUrl: landing,
            isRemote: isRem,
            isVerified: true
        };
    });
}
}),"[project]/lib/adapters/usajobs.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "fetchUsaJobs",
    ()=>fetchUsaJobs,
    "isUsaJobsConfigured",
    ()=>isUsaJobsConfigured
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/locations.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/helpers.ts [app-route] (ecmascript)");
;
;
function isUsaJobsConfigured() {
    return Boolean(process.env.USAJOBS_API_KEY && process.env.USAJOBS_USER_AGENT);
}
async function fetchUsaJobs() {
    const apiKey = process.env.USAJOBS_API_KEY;
    const userAgent = process.env.USAJOBS_USER_AGENT;
    if (!apiKey || !userAgent) return [];
    const res = await fetch("https://data.usajobs.gov/api/search?Keyword=Software%20Developer&ResultsPerPage=20", {
        headers: {
            "Authorization-Key": apiKey,
            "User-Agent": userAgent,
            Host: "data.usajobs.gov"
        },
        signal: AbortSignal.timeout(8000),
        next: {
            revalidate: 1800
        }
    });
    if (!res.ok) {
        throw new Error(`USAJOBS API returned HTTP ${res.status}`);
    }
    const data = await res.json();
    return (data.SearchResult?.SearchResultItems ?? []).map((item)=>{
        const d = item.MatchedObjectDescriptor;
        const locRaw = d.PositionLocationDisplay || "United States";
        const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseLocation"])(locRaw);
        const isRem = locRaw.toLowerCase().includes("remote");
        const { workMode, remoteScope } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifyRemoteScope"])(locRaw, isRem);
        const summary = d.UserArea?.Details?.JobSummary || "";
        const remun = d.PositionRemuneration?.[0];
        return {
            id: `usajobs-${item.MatchedObjectId}`,
            title: d.PositionTitle,
            company: d.OrganizationName,
            location: locRaw,
            country: "United States",
            state: parsed.state,
            city: parsed.city,
            jobType: "Full-time",
            workMode,
            remoteScope,
            experience: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["inferExperience"])(d.PositionTitle, summary),
            salaryMin: remun?.MinimumRange ? Number(remun.MinimumRange) : null,
            salaryMax: remun?.MaximumRange ? Number(remun.MaximumRange) : null,
            currency: "USD",
            description: summary,
            skills: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSkills"])(`${d.PositionTitle} ${summary}`),
            postedAt: d.PublicationStartDate || new Date().toISOString(),
            source: "USAJOBS",
            sourceUrl: d.PositionURI,
            applyUrl: d.ApplyURI?.[0] || d.PositionURI,
            isRemote: isRem,
            isVerified: true
        };
    });
}
}),"[project]/lib/companies.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "COMPANY_DIRECTORY",
    ()=>COMPANY_DIRECTORY
]);
const COMPANY_DIRECTORY = [
    // Indian Product & Fintech Companies (including live Lever ATS)
    {
        slug: "cred",
        name: "CRED",
        industry: "Fintech",
        headquarters: "Bangalore, Karnataka",
        indiaHubs: [
            "Bangalore"
        ],
        website: "https://cred.club",
        careersUrl: "https://careers.cred.club",
        atsType: "lever",
        atsToken: "cred",
        description: "Members-only credit card bill payment and financial services platform.",
        techStack: [
            "React",
            "TypeScript",
            "Next.js",
            "Node.js",
            "Go",
            "Kotlin"
        ]
    },
    {
        slug: "meesho",
        name: "Meesho",
        industry: "E-Commerce",
        headquarters: "Bangalore, Karnataka",
        indiaHubs: [
            "Bangalore"
        ],
        website: "https://www.meesho.com",
        careersUrl: "https://www.meesho.io/jobs",
        atsType: "lever",
        atsToken: "meesho",
        description: "India's leading social commerce and e-commerce marketplace.",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "Java"
        ]
    },
    {
        slug: "razorpay",
        name: "Razorpay",
        industry: "Fintech / Payments",
        headquarters: "Bangalore, Karnataka",
        indiaHubs: [
            "Bangalore",
            "Gurugram",
            "Mumbai"
        ],
        website: "https://razorpay.com",
        careersUrl: "https://razorpay.com/jobs/",
        atsType: "none",
        description: "Full-stack payments and banking platform for Indian businesses.",
        techStack: [
            "React",
            "TypeScript",
            "Redux",
            "Node.js",
            "Go"
        ]
    },
    {
        slug: "phonepe",
        name: "PhonePe",
        industry: "Fintech / UPI",
        headquarters: "Bangalore, Karnataka",
        indiaHubs: [
            "Bangalore",
            "Pune",
            "Mumbai"
        ],
        website: "https://www.phonepe.com",
        careersUrl: "https://www.phonepe.com/careers/",
        atsType: "none",
        description: "Digital payments and financial technology company serving millions across India.",
        techStack: [
            "React",
            "TypeScript",
            "JavaScript",
            "Java",
            "React Native"
        ]
    },
    {
        slug: "paytm",
        name: "Paytm",
        industry: "Fintech",
        headquarters: "Noida, Uttar Pradesh",
        indiaHubs: [
            "Noida",
            "Bangalore",
            "Mumbai"
        ],
        website: "https://paytm.com",
        careersUrl: "https://paytm.com/careers/",
        atsType: "none",
        description: "Pioneer of digital payments, commerce, and financial services in India.",
        techStack: [
            "React",
            "Next.js",
            "JavaScript",
            "Node.js"
        ]
    },
    {
        slug: "flipkart",
        name: "Flipkart",
        industry: "E-Commerce",
        headquarters: "Bangalore, Karnataka",
        indiaHubs: [
            "Bangalore",
            "Hyderabad",
            "Delhi"
        ],
        website: "https://www.flipkart.com",
        careersUrl: "https://www.flipkartcareers.com/",
        atsType: "none",
        description: "India's largest e-commerce marketplace.",
        techStack: [
            "React",
            "TypeScript",
            "React Native",
            "Node.js",
            "Java"
        ]
    },
    {
        slug: "swiggy",
        name: "Swiggy",
        industry: "FoodTech & Quick Commerce",
        headquarters: "Bangalore, Karnataka",
        indiaHubs: [
            "Bangalore",
            "Hyderabad"
        ],
        website: "https://www.swiggy.com",
        careersUrl: "https://careers.swiggy.com/",
        atsType: "none",
        description: "Leading on-demand convenience and food delivery platform.",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "Go",
            "Java"
        ]
    },
    {
        slug: "zomato",
        name: "Zomato",
        industry: "FoodTech",
        headquarters: "Gurugram, Haryana",
        indiaHubs: [
            "Gurugram",
            "Bangalore"
        ],
        website: "https://www.zomato.com",
        careersUrl: "https://www.zomato.com/careers",
        atsType: "none",
        description: "Restaurant aggregator, food delivery, and quick-commerce platform.",
        techStack: [
            "React",
            "TypeScript",
            "Next.js",
            "Python",
            "Go"
        ]
    },
    {
        slug: "browserstack",
        name: "BrowserStack",
        industry: "Developer Tools / SaaS",
        headquarters: "Mumbai, Maharashtra",
        indiaHubs: [
            "Mumbai",
            "Bangalore"
        ],
        website: "https://www.browserstack.com",
        careersUrl: "https://www.browserstack.com/careers",
        atsType: "none",
        description: "Cloud web and mobile testing platform used by developers worldwide.",
        techStack: [
            "React",
            "TypeScript",
            "JavaScript",
            "Ruby",
            "Node.js"
        ]
    },
    {
        slug: "postman",
        name: "Postman",
        industry: "Developer Tools / API Platform",
        headquarters: "Bangalore, Karnataka",
        indiaHubs: [
            "Bangalore"
        ],
        website: "https://www.postman.com",
        careersUrl: "https://www.postman.com/company/careers/",
        atsType: "none",
        description: "World's leading API platform for building and using APIs.",
        techStack: [
            "React",
            "TypeScript",
            "Node.js",
            "Electron",
            "Next.js"
        ]
    },
    {
        slug: "groww",
        name: "Groww",
        industry: "Fintech / Investing",
        headquarters: "Bangalore, Karnataka",
        indiaHubs: [
            "Bangalore"
        ],
        website: "https://groww.in",
        careersUrl: "https://groww.in/careers",
        atsType: "none",
        description: "Online investment platform for stocks, mutual funds, and ETFs.",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "Java",
            "Spring Boot"
        ]
    },
    {
        slug: "zoho",
        name: "Zoho",
        industry: "Enterprise SaaS",
        headquarters: "Chennai, Tamil Nadu",
        indiaHubs: [
            "Chennai",
            "Tenkasi",
            "Renigunta"
        ],
        website: "https://www.zoho.com",
        careersUrl: "https://www.zoho.com/careers/",
        atsType: "none",
        description: "Global suite of cloud software applications for businesses.",
        techStack: [
            "JavaScript",
            "React",
            "Ember.js",
            "Java"
        ]
    },
    {
        slug: "freshworks",
        name: "Freshworks",
        industry: "Enterprise SaaS",
        headquarters: "Chennai, Tamil Nadu",
        indiaHubs: [
            "Chennai",
            "Bangalore",
            "Hyderabad"
        ],
        website: "https://www.freshworks.com",
        careersUrl: "https://www.freshworks.com/company/careers/",
        atsType: "none",
        description: "Customer engagement and IT service management SaaS.",
        techStack: [
            "React",
            "TypeScript",
            "Ember.js",
            "Ruby",
            "Java"
        ]
    },
    // Gujarat-based IT Companies & Startups
    {
        slug: "simform",
        name: "Simform",
        industry: "Digital Product Engineering",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad",
            "Surat"
        ],
        isGujaratBased: true,
        website: "https://www.simform.com",
        careersUrl: "https://www.simform.com/careers/",
        atsType: "none",
        description: "Gujarat-headquartered product engineering and cloud consulting company.",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "Node.js",
            "AWS"
        ]
    },
    {
        slug: "radixweb",
        name: "Radixweb",
        industry: "Software Development",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad",
            "Gandhinagar"
        ],
        isGujaratBased: true,
        website: "https://radixweb.com",
        careersUrl: "https://radixweb.com/careers",
        atsType: "none",
        description: "Custom software development and IT outsourcing firm in Ahmedabad.",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "Angular",
            ".NET"
        ]
    },
    {
        slug: "bacancy-technology",
        name: "Bacancy Technology",
        industry: "Agile Software Development",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad",
            "Gandhinagar"
        ],
        isGujaratBased: true,
        website: "https://www.bacancytechnology.com",
        careersUrl: "https://www.bacancytechnology.com/careers",
        atsType: "none",
        description: "Full-stack web, mobile, and AI engineering company based in Ahmedabad.",
        techStack: [
            "React",
            "Next.js",
            "Vue.js",
            "Node.js",
            "Ruby on Rails"
        ]
    },
    {
        slug: "tatvasoft",
        name: "TatvaSoft",
        industry: "IT Services & Consulting",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad"
        ],
        isGujaratBased: true,
        website: "https://www.tatvasoft.com",
        careersUrl: "https://www.tatvasoft.com/career",
        atsType: "none",
        description: "CMMI Level 3 software development company in Ahmedabad.",
        techStack: [
            "React",
            "Angular",
            "TypeScript",
            "Node.js",
            ".NET"
        ]
    },
    {
        slug: "einfochips",
        name: "eInfochips (Arrow Electronics)",
        industry: "Product Engineering & IoT",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad",
            "Pune",
            "Bangalore",
            "Chennai"
        ],
        isGujaratBased: true,
        website: "https://www.einfochips.com",
        careersUrl: "https://www.einfochips.com/careers/",
        atsType: "none",
        description: "Engineering R&D services, cloud, and digital transformation company.",
        techStack: [
            "React",
            "TypeScript",
            "Angular",
            "Embedded",
            "Cloud"
        ]
    },
    {
        slug: "openxcell",
        name: "OpenXcell",
        industry: "Software & AI Engineering",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad"
        ],
        isGujaratBased: true,
        website: "https://www.openxcell.com",
        careersUrl: "https://www.openxcell.com/careers/",
        atsType: "none",
        description: "Software and mobile app development company in Ahmedabad.",
        techStack: [
            "React",
            "Next.js",
            "Node.js",
            "Python"
        ]
    },
    {
        slug: "cygnet-infotech",
        name: "Cygnet.One (Cygnet Infotech)",
        industry: "Enterprise Software & TaxTech",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad",
            "Pune"
        ],
        isGujaratBased: true,
        website: "https://www.cygnet.one",
        careersUrl: "https://www.cygnet.one/careers/",
        atsType: "none",
        description: "Global technology and TaxTech solutions provider headquartered in Ahmedabad.",
        techStack: [
            "React",
            "TypeScript",
            "Angular",
            ".NET",
            "Java"
        ]
    },
    {
        slug: "zealousweb",
        name: "ZealousWeb",
        industry: "Web & Digital Engineering",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad"
        ],
        isGujaratBased: true,
        website: "https://www.zealousweb.com",
        careersUrl: "https://www.zealousweb.com/careers/",
        atsType: "none",
        description: "Digital transformation and frontend/web engineering agency in Gujarat.",
        techStack: [
            "React",
            "Next.js",
            "Tailwind CSS",
            "JavaScript",
            "PHP"
        ]
    },
    {
        slug: "mindinventory",
        name: "Mindinventory",
        industry: "Digital Product Engineering",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad"
        ],
        isGujaratBased: true,
        website: "https://www.mindinventory.com",
        careersUrl: "https://www.mindinventory.com/careers.php",
        atsType: "none",
        description: "Product engineering company in Ahmedabad building MERN, React.js & Next.js apps.",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "Redux Toolkit",
            "Node.js"
        ]
    },
    {
        slug: "cmarix",
        name: "CMARIX InfoTech",
        industry: "Web & Mobile Engineering",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad"
        ],
        isGujaratBased: true,
        website: "https://www.cmarix.com",
        careersUrl: "https://www.cmarix.com/career.html",
        atsType: "none",
        description: "Enterprise web and mobile app development company in Ahmedabad.",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "Node.js"
        ]
    },
    {
        slug: "infynno",
        name: "Infynno Solutions",
        industry: "Software Development",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad"
        ],
        isGujaratBased: true,
        website: "https://infynno.com",
        careersUrl: "https://infynno.com/career/",
        atsType: "none",
        description: "Ahmedabad software engineering team building React.js and Next.js products.",
        techStack: [
            "React",
            "Next.js",
            "Tailwind CSS",
            "Laravel",
            "Node.js"
        ]
    },
    {
        slug: "addact",
        name: "Addact Technologies",
        industry: "Digital Experience & CMS",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad"
        ],
        isGujaratBased: true,
        website: "https://www.addact.net",
        careersUrl: "https://www.addact.net/careers",
        atsType: "none",
        description: "Digital transformation, UI/UX engineering, and Next.js/React development in Ahmedabad.",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "Sitecore",
            "Headless CMS"
        ]
    },
    {
        slug: "drc-systems",
        name: "DRC Systems",
        industry: "IT Services & Enterprise Tech",
        headquarters: "GIFT City, Gandhinagar, Gujarat",
        indiaHubs: [
            "Gandhinagar",
            "GIFT City"
        ],
        isGujaratBased: true,
        website: "https://www.drcsystems.com",
        careersUrl: "https://www.drcsystems.com/careers/",
        atsType: "none",
        description: "GIFT City (Gandhinagar) IT services and enterprise software company.",
        techStack: [
            "React",
            "Next.js",
            "Angular",
            "TypeScript",
            "Node.js"
        ]
    },
    {
        slug: "enacton",
        name: "EnactOn Technologies",
        industry: "SaaS & Web Engineering",
        headquarters: "Surat, Gujarat",
        indiaHubs: [
            "Surat"
        ],
        isGujaratBased: true,
        website: "https://www.enacton.com",
        careersUrl: "https://www.enacton.com/careers/",
        atsType: "none",
        description: "Surat-based SaaS and web development company hiring React.js & Next.js developers.",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "SEO"
        ]
    },
    // Global Tech Companies with Live Greenhouse ATS
    {
        slug: "stripe",
        name: "Stripe",
        industry: "Fintech / Payments Infrastructure",
        headquarters: "San Francisco, USA & Dublin, Ireland",
        indiaHubs: [
            "Bangalore"
        ],
        website: "https://stripe.com",
        careersUrl: "https://stripe.com/jobs",
        atsType: "greenhouse",
        atsToken: "stripe",
        description: "Financial infrastructure platform for the internet.",
        techStack: [
            "React",
            "TypeScript",
            "Ruby",
            "Go",
            "Java"
        ]
    },
    {
        slug: "gitlab",
        name: "GitLab",
        industry: "DevSecOps Platform",
        headquarters: "All-Remote (Worldwide)",
        indiaHubs: [
            "Remote India"
        ],
        website: "https://about.gitlab.com",
        careersUrl: "https://about.gitlab.com/jobs/",
        atsType: "greenhouse",
        atsToken: "gitlab",
        description: "Comprehensive AI-powered DevSecOps platform with an all-remote culture.",
        techStack: [
            "Vue.js",
            "JavaScript",
            "TypeScript",
            "Ruby on Rails",
            "Go"
        ]
    },
    {
        slug: "figma",
        name: "Figma",
        industry: "Design & Collaboration SaaS",
        headquarters: "San Francisco, USA",
        indiaHubs: [
            "Remote / Global"
        ],
        website: "https://www.figma.com",
        careersUrl: "https://www.figma.com/careers/",
        atsType: "greenhouse",
        atsToken: "figma",
        description: "Collaborative interface design and developer handoff tool.",
        techStack: [
            "TypeScript",
            "React",
            "WebAssembly",
            "C++"
        ]
    },
    {
        slug: "datadog",
        name: "Datadog",
        industry: "Cloud Monitoring & Observability",
        headquarters: "New York, USA",
        indiaHubs: [
            "Remote / Global"
        ],
        website: "https://www.datadoghq.com",
        careersUrl: "https://careers.datadoghq.com/",
        atsType: "greenhouse",
        atsToken: "datadog",
        description: "Observability and security platform for cloud applications.",
        techStack: [
            "React",
            "TypeScript",
            "Go",
            "Python"
        ]
    },
    {
        slug: "cloudflare",
        name: "Cloudflare",
        industry: "Cloud Security & Edge Network",
        headquarters: "San Francisco, USA",
        indiaHubs: [
            "Bangalore",
            "Delhi",
            "Mumbai"
        ],
        website: "https://www.cloudflare.com",
        careersUrl: "https://www.cloudflare.com/careers/",
        atsType: "greenhouse",
        atsToken: "cloudflare",
        description: "Global connectivity cloud powering security, performance, and Workers.",
        techStack: [
            "React",
            "TypeScript",
            "Rust",
            "Go"
        ]
    },
    // Major Indian IT Services & Global Enterprises
    {
        slug: "tcs",
        name: "TCS (Tata Consultancy Services)",
        industry: "IT Services & Consulting",
        headquarters: "Mumbai, Maharashtra",
        indiaHubs: [
            "Mumbai",
            "Gandhinagar",
            "Ahmedabad",
            "Pune",
            "Bangalore",
            "Hyderabad",
            "Chennai",
            "Noida"
        ],
        website: "https://www.tcs.com",
        careersUrl: "https://www.tcs.com/careers",
        atsType: "none",
        description: "Global IT services, consulting, and business solutions organization.",
        techStack: [
            "React",
            "Angular",
            "TypeScript",
            "Java",
            "Cloud"
        ]
    },
    {
        slug: "infosys",
        name: "Infosys",
        industry: "IT Services & Digital Consulting",
        headquarters: "Bangalore, Karnataka",
        indiaHubs: [
            "Bangalore",
            "Pune",
            "Hyderabad",
            "Chennai",
            "Mysore",
            "Bhubaneswar"
        ],
        website: "https://www.infosys.com",
        careersUrl: "https://www.infosys.com/careers/",
        atsType: "none",
        description: "Global leader in next-generation digital services and consulting.",
        techStack: [
            "React",
            "Next.js",
            "Angular",
            "TypeScript",
            "Java"
        ]
    },
    {
        slug: "wipro",
        name: "Wipro",
        industry: "IT Services & Consulting",
        headquarters: "Bangalore, Karnataka",
        indiaHubs: [
            "Bangalore",
            "Pune",
            "Hyderabad",
            "Chennai",
            "Gurugram"
        ],
        website: "https://www.wipro.com",
        careersUrl: "https://careers.wipro.com/",
        atsType: "none",
        description: "Leading technology services and consulting company.",
        techStack: [
            "React",
            "JavaScript",
            "TypeScript",
            "Node.js"
        ]
    },
    {
        slug: "accenture",
        name: "Accenture",
        industry: "Consulting & Technology",
        headquarters: "Dublin, Ireland",
        indiaHubs: [
            "Bangalore",
            "Mumbai",
            "Pune",
            "Hyderabad",
            "Chennai",
            "Gurugram",
            "Kolkata"
        ],
        website: "https://www.accenture.com",
        careersUrl: "https://www.accenture.com/in-en/careers",
        atsType: "none",
        description: "Global professional services company with leading digital capabilities.",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "Salesforce",
            "SAP"
        ]
    },
    {
        slug: "cognizant",
        name: "Cognizant",
        industry: "IT Services",
        headquarters: "Teaneck, USA / Chennai, India",
        indiaHubs: [
            "Chennai",
            "Bangalore",
            "Hyderabad",
            "Pune",
            "Kolkata",
            "Kochi"
        ],
        website: "https://www.cognizant.com",
        careersUrl: "https://careers.cognizant.com/",
        atsType: "none",
        description: "Multinational IT services and consulting company.",
        techStack: [
            "React",
            "Angular",
            "JavaScript",
            "Java"
        ]
    },
    {
        slug: "capgemini",
        name: "Capgemini",
        industry: "IT Consulting",
        headquarters: "Paris, France",
        indiaHubs: [
            "Mumbai",
            "Pune",
            "Bangalore",
            "Hyderabad",
            "Chennai",
            "Noida",
            "Gandhinagar"
        ],
        website: "https://www.capgemini.com",
        careersUrl: "https://www.capgemini.com/in-en/careers/",
        atsType: "none",
        description: "Global leader in partnering with companies to transform technology.",
        techStack: [
            "React",
            "TypeScript",
            "Angular",
            "Java"
        ]
    },
    {
        slug: "ibm",
        name: "IBM",
        industry: "Enterprise Tech & AI",
        headquarters: "Armonk, USA",
        indiaHubs: [
            "Bangalore",
            "Hyderabad",
            "Pune",
            "Gurugram",
            "Kochi",
            "Ahmedabad"
        ],
        website: "https://www.ibm.com",
        careersUrl: "https://www.ibm.com/in-en/careers",
        atsType: "none",
        description: "Global hybrid cloud and AI technology company.",
        techStack: [
            "React",
            "TypeScript",
            "Carbon Design",
            "Node.js"
        ]
    },
    {
        slug: "microsoft",
        name: "Microsoft",
        industry: "Cloud, OS & AI",
        headquarters: "Redmond, USA",
        indiaHubs: [
            "Hyderabad",
            "Bangalore",
            "Noida"
        ],
        website: "https://www.microsoft.com",
        careersUrl: "https://careers.microsoft.com/",
        atsType: "none",
        description: "Global technology leader building Azure, TypeScript, VS Code, and AI.",
        techStack: [
            "TypeScript",
            "React",
            "Fluent UI",
            "C#",
            "Azure"
        ]
    },
    {
        slug: "google",
        name: "Google",
        industry: "Search, Cloud & AI",
        headquarters: "Mountain View, USA",
        indiaHubs: [
            "Bangalore",
            "Hyderabad",
            "Gurugram",
            "Mumbai",
            "Pune"
        ],
        website: "https://about.google",
        careersUrl: "https://www.google.com/about/careers/applications/",
        atsType: "none",
        description: "Global technology company organizing the world's information.",
        techStack: [
            "TypeScript",
            "Angular",
            "React",
            "Go",
            "C++"
        ]
    },
    {
        slug: "amazon",
        name: "Amazon",
        industry: "Cloud (AWS) & E-Commerce",
        headquarters: "Seattle, USA",
        indiaHubs: [
            "Bangalore",
            "Hyderabad",
            "Chennai",
            "Delhi",
            "Mumbai"
        ],
        website: "https://www.amazon.com",
        careersUrl: "https://www.amazon.jobs/en/",
        atsType: "none",
        description: "Global e-commerce and cloud computing (AWS) leader.",
        techStack: [
            "React",
            "TypeScript",
            "Java",
            "AWS"
        ]
    },
    {
        slug: "atlassian",
        name: "Atlassian",
        industry: "Collaboration & DevTools",
        headquarters: "Sydney, Australia",
        indiaHubs: [
            "Bangalore",
            "Remote India"
        ],
        website: "https://www.atlassian.com",
        careersUrl: "https://www.atlassian.com/company/careers",
        atsType: "none",
        description: "Makers of Jira, Confluence, Trello, and Bitbucket.",
        techStack: [
            "React",
            "TypeScript",
            "GraphQL",
            "Java"
        ]
    },
    {
        slug: "salesforce",
        name: "Salesforce",
        industry: "Enterprise CRM & Cloud",
        headquarters: "San Francisco, USA",
        indiaHubs: [
            "Hyderabad",
            "Bangalore",
            "Mumbai",
            "Jaipur"
        ],
        website: "https://www.salesforce.com",
        careersUrl: "https://careers.salesforce.com/",
        atsType: "none",
        description: "World's #1 AI CRM platform.",
        techStack: [
            "JavaScript",
            "TypeScript",
            "LWC",
            "React",
            "Java"
        ]
    },
    {
        slug: "adobe",
        name: "Adobe",
        industry: "Creative & Digital Experience",
        headquarters: "San Jose, USA",
        indiaHubs: [
            "Noida",
            "Bangalore"
        ],
        website: "https://www.adobe.com",
        careersUrl: "https://careers.adobe.com/",
        atsType: "none",
        description: "Creative Cloud, Document Cloud, and Experience Cloud software.",
        techStack: [
            "React",
            "TypeScript",
            "React Spectrum",
            "JavaScript"
        ]
    },
    {
        slug: "oracle",
        name: "Oracle",
        industry: "Database & Cloud Infrastructure",
        headquarters: "Austin, USA",
        indiaHubs: [
            "Bangalore",
            "Hyderabad",
            "Noida",
            "Pune",
            "Gandhinagar"
        ],
        website: "https://www.oracle.com",
        careersUrl: "https://www.oracle.com/in/corporate/careers/",
        atsType: "none",
        description: "Enterprise cloud infrastructure, databases, and applications.",
        techStack: [
            "TypeScript",
            "React",
            "Oracle JET",
            "Java"
        ]
    },
    {
        slug: "sap",
        name: "SAP",
        industry: "Enterprise Software",
        headquarters: "Walldorf, Germany",
        indiaHubs: [
            "Bangalore",
            "Pune",
            "Gurugram",
            "Mumbai"
        ],
        website: "https://www.sap.com",
        careersUrl: "https://jobs.sap.com/",
        atsType: "none",
        description: "Enterprise application software and business AI.",
        techStack: [
            "React",
            "TypeScript",
            "UI5",
            "Java"
        ]
    },
    {
        slug: "hcltech",
        name: "HCLTech",
        industry: "IT Services & Engineering",
        headquarters: "Noida, Uttar Pradesh",
        indiaHubs: [
            "Noida",
            "Bangalore",
            "Chennai",
            "Hyderabad",
            "Pune",
            "Vadodara"
        ],
        website: "https://www.hcltech.com",
        careersUrl: "https://www.hcltech.com/careers",
        atsType: "none",
        description: "Global technology company delivering digital, engineering, and cloud services.",
        techStack: [
            "React",
            "Angular",
            "TypeScript",
            "Java",
            ".NET"
        ]
    },
    {
        slug: "tech-mahindra",
        name: "Tech Mahindra",
        industry: "IT Services & Telecom",
        headquarters: "Pune, Maharashtra",
        indiaHubs: [
            "Pune",
            "Hyderabad",
            "Bangalore",
            "Noida",
            "Chennai",
            "Gandhinagar"
        ],
        website: "https://www.techmahindra.com",
        careersUrl: "https://careers.techmahindra.com/",
        atsType: "none",
        description: "Digital transformation, consulting, and business re-engineering services.",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "Java"
        ]
    },
    {
        slug: "ltimindtree",
        name: "LTIMindtree",
        industry: "IT Consulting & Digital",
        headquarters: "Mumbai, Maharashtra",
        indiaHubs: [
            "Mumbai",
            "Pune",
            "Bangalore",
            "Hyderabad",
            "Chennai"
        ],
        website: "https://www.ltimindtree.com",
        careersUrl: "https://www.ltimindtree.com/careers/",
        atsType: "none",
        description: "Global technology consulting and digital solutions company.",
        techStack: [
            "React",
            "TypeScript",
            "Angular",
            "Node.js"
        ]
    },
    {
        slug: "persistent-systems",
        name: "Persistent Systems",
        industry: "Digital Engineering",
        headquarters: "Pune, Maharashtra",
        indiaHubs: [
            "Pune",
            "Nagpur",
            "Bangalore",
            "Hyderabad"
        ],
        website: "https://www.persistent.com",
        careersUrl: "https://www.persistent.com/careers/",
        atsType: "none",
        description: "Digital engineering and enterprise modernization partner.",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "Java",
            "AWS"
        ]
    },
    {
        slug: "mphasis",
        name: "Mphasis",
        industry: "Cloud & Cognitive Services",
        headquarters: "Bangalore, Karnataka",
        indiaHubs: [
            "Bangalore",
            "Pune",
            "Chennai",
            "Mumbai"
        ],
        website: "https://www.mphasis.com",
        careersUrl: "https://careers.mphasis.com/",
        atsType: "none",
        description: "Next-gen IT solutions and cloud transformation.",
        techStack: [
            "React",
            "Angular",
            "TypeScript",
            "Java"
        ]
    },
    {
        slug: "zensar",
        name: "Zensar Technologies",
        industry: "Digital Solutions",
        headquarters: "Pune, Maharashtra",
        indiaHubs: [
            "Pune",
            "Hyderabad",
            "Bangalore"
        ],
        website: "https://www.zensar.com",
        careersUrl: "https://www.zensar.com/careers",
        atsType: "none",
        description: "Experience engineering and digital technology services.",
        techStack: [
            "React",
            "TypeScript",
            "Next.js",
            "JavaScript"
        ]
    },
    {
        slug: "hexaware",
        name: "Hexaware",
        industry: "IT & BPO Services",
        headquarters: "Navi Mumbai, Maharashtra",
        indiaHubs: [
            "Navi Mumbai",
            "Chennai",
            "Pune",
            "Bangalore"
        ],
        website: "https://hexaware.com",
        careersUrl: "https://jobs.hexaware.com/",
        atsType: "none",
        description: "Global technology and digital operations company.",
        techStack: [
            "React",
            "Angular",
            "TypeScript",
            "Cloud"
        ]
    },
    {
        slug: "deloitte",
        name: "Deloitte India",
        industry: "Consulting & Technology",
        headquarters: "Mumbai, Maharashtra",
        indiaHubs: [
            "Hyderabad",
            "Bangalore",
            "Mumbai",
            "Gurugram",
            "Pune",
            "Ahmedabad"
        ],
        website: "https://www2.deloitte.com/in",
        careersUrl: "https://jobsindia.deloitte.com/",
        atsType: "none",
        description: "Global consulting, digital engineering, and enterprise advisory.",
        techStack: [
            "React",
            "TypeScript",
            "Next.js",
            "Salesforce"
        ]
    },
    {
        slug: "ey",
        name: "EY India",
        industry: "Consulting & Tech",
        headquarters: "Gurugram, Haryana",
        indiaHubs: [
            "Bangalore",
            "Gurugram",
            "Mumbai",
            "Kochi",
            "Pune",
            "Hyderabad"
        ],
        website: "https://www.ey.com/en_in",
        careersUrl: "https://careers.ey.com/",
        atsType: "none",
        description: "Global assurance, consulting, and technology transformation.",
        techStack: [
            "React",
            "Angular",
            "TypeScript",
            "Azure"
        ]
    },
    {
        slug: "pwc",
        name: "PwC India",
        industry: "Consulting & Digital",
        headquarters: "Kolkata, West Bengal",
        indiaHubs: [
            "Kolkata",
            "Bangalore",
            "Mumbai",
            "Gurugram",
            "Hyderabad"
        ],
        website: "https://www.pwc.in",
        careersUrl: "https://www.pwc.in/careers.html",
        atsType: "none",
        description: "Technology consulting, cloud, and digital experience services.",
        techStack: [
            "React",
            "TypeScript",
            "JavaScript",
            "AWS"
        ]
    },
    {
        slug: "kpmg",
        name: "KPMG India",
        industry: "Advisory & Tech",
        headquarters: "Mumbai, Maharashtra",
        indiaHubs: [
            "Mumbai",
            "Gurugram",
            "Bangalore",
            "Pune",
            "Ahmedabad"
        ],
        website: "https://kpmg.com/in",
        careersUrl: "https://kpmg.com/in/en/home/careers.html",
        atsType: "none",
        description: "Enterprise advisory, digital engineering, and cloud services.",
        techStack: [
            "React",
            "TypeScript",
            "Node.js",
            "Azure"
        ]
    },
    {
        slug: "linear",
        name: "Linear",
        industry: "Developer Tools / SaaS",
        headquarters: "San Francisco, USA (Remote)",
        indiaHubs: [
            "Remote / Global"
        ],
        website: "https://linear.app",
        careersUrl: "https://linear.app/careers",
        atsType: "ashby",
        atsToken: "linear",
        description: "Purpose-built tool for modern product development and issue tracking.",
        techStack: [
            "React",
            "TypeScript",
            "MobX",
            "Node.js"
        ]
    },
    {
        slug: "ramp",
        name: "Ramp",
        industry: "Fintech",
        headquarters: "New York, USA",
        indiaHubs: [
            "Remote / Global"
        ],
        website: "https://ramp.com",
        careersUrl: "https://ramp.com/careers",
        atsType: "ashby",
        atsToken: "ramp",
        description: "Corporate cards and finance automation platform.",
        techStack: [
            "React",
            "TypeScript",
            "Next.js",
            "Python"
        ]
    },
    {
        slug: "replit",
        name: "Replit",
        industry: "AI & Cloud IDE",
        headquarters: "San Francisco, USA",
        indiaHubs: [
            "Remote / Global"
        ],
        website: "https://replit.com",
        careersUrl: "https://replit.com/site/careers",
        atsType: "ashby",
        atsToken: "replit",
        description: "Collaborative browser-based IDE and AI software creation platform.",
        techStack: [
            "React",
            "TypeScript",
            "Next.js",
            "Go"
        ]
    },
    {
        slug: "supabase",
        name: "Supabase",
        industry: "Open Source Backend / Postgres",
        headquarters: "All-Remote (Worldwide)",
        indiaHubs: [
            "Remote India"
        ],
        website: "https://supabase.com",
        careersUrl: "https://supabase.com/careers",
        atsType: "ashby",
        atsToken: "supabase",
        description: "Open-source Postgres development platform with auth, storage, and edge functions.",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "PostgreSQL"
        ]
    },
    // Multi-Industry Gujarat Companies (Manufacturing, Pharma, Chemical, Textile, Diamond, Auto, Finance, Logistics, Healthcare, Digital)
    {
        slug: "zydus-lifesciences",
        name: "Zydus Lifesciences",
        industry: "Chemical & Pharmaceutical",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad",
            "Ankleshwar",
            "Vadodara",
            "Bharuch"
        ],
        isGujaratBased: true,
        website: "https://www.zyduslife.com",
        careersUrl: "https://www.zyduslife.com/career",
        atsType: "none",
        description: "Leading Indian pharmaceutical & life sciences company headquartered in Ahmedabad.",
        techStack: [
            "SAP",
            "IT",
            "Chemical Engineering",
            "QA",
            "Data Analytics"
        ]
    },
    {
        slug: "torrent-pharma",
        name: "Torrent Pharmaceuticals",
        industry: "Chemical & Pharmaceutical",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad",
            "Gandhinagar",
            "Dahej",
            "Bharuch"
        ],
        isGujaratBased: true,
        website: "https://www.torrentpharma.com",
        careersUrl: "https://www.torrentpharma.com/index.php/careers/join_us",
        atsType: "none",
        description: "Major pharmaceutical company with headquarters in Ahmedabad and plants in Gujarat.",
        techStack: [
            "SAP",
            "Digital",
            "Chemical Engineering",
            "R&D"
        ]
    },
    {
        slug: "alembic-pharma",
        name: "Alembic Pharmaceuticals",
        industry: "Chemical & Pharmaceutical",
        headquarters: "Vadodara, Gujarat",
        indiaHubs: [
            "Vadodara",
            "Panelav",
            "Halol"
        ],
        isGujaratBased: true,
        website: "https://www.alembicpharmaceuticals.com",
        careersUrl: "https://www.alembicpharmaceuticals.com/careers/",
        atsType: "none",
        description: "Vadodara-headquartered pharmaceutical and R&D enterprise.",
        techStack: [
            "Chemical Engineering",
            "ERP",
            "Java",
            "IT"
        ]
    },
    {
        slug: "upl-limited",
        name: "UPL Limited",
        industry: "Chemical & Agro",
        headquarters: "Ankleshwar & Vapi, Gujarat",
        indiaHubs: [
            "Ankleshwar",
            "Vapi",
            "Jhagadia",
            "Dahej"
        ],
        isGujaratBased: true,
        website: "https://www.upl-ltd.com",
        careersUrl: "https://www.upl-ltd.com/careers",
        atsType: "none",
        description: "Global sustainable agriculture & specialty chemicals leader with major Gujarat plants.",
        techStack: [
            "Chemical Engineering",
            "SAP",
            "IoT",
            "Data Analytics"
        ]
    },
    {
        slug: "gnfc",
        name: "GNFC (Gujarat Narmada Valley Fertilizers)",
        industry: "Chemical & Manufacturing",
        headquarters: "Bharuch, Gujarat",
        indiaHubs: [
            "Bharuch",
            "Dahej"
        ],
        isGujaratBased: true,
        website: "https://www.gnfc.in",
        careersUrl: "https://www.gnfc.in/career/",
        atsType: "none",
        description: "Leading chemical, fertilizer, and IT solutions enterprise in Bharuch, Gujarat.",
        techStack: [
            "Chemical Engineering",
            "Mechanical",
            "IT",
            "SAP"
        ]
    },
    {
        slug: "larsen-toubro-hazira",
        name: "Larsen & Toubro (L&T)",
        industry: "Engineering & Manufacturing",
        headquarters: "Hazira, Surat & Vadodara, Gujarat",
        indiaHubs: [
            "Surat",
            "Hazira",
            "Vadodara",
            "Ahmedabad"
        ],
        isGujaratBased: true,
        website: "https://www.larsentoubro.com",
        careersUrl: "https://www.larsentoubro.com/corporate/careers/",
        atsType: "none",
        description: "Heavy engineering, defence, and manufacturing complexes in Hazira (Surat) and Vadodara.",
        techStack: [
            "Mechanical Engineering",
            "CAD",
            "React",
            "Java",
            "Cloud"
        ]
    },
    {
        slug: "jyoti-cnc",
        name: "Jyoti CNC Automation",
        industry: "Engineering & Manufacturing",
        headquarters: "Rajkot, Gujarat",
        indiaHubs: [
            "Rajkot"
        ],
        isGujaratBased: true,
        website: "https://jyoti.co.in",
        careersUrl: "https://jyoti.co.in/career/",
        atsType: "none",
        description: "Rajkot-headquartered CNC machine tools and industrial automation manufacturer.",
        techStack: [
            "Mechanical Engineering",
            "CNC",
            "Embedded",
            "CAD"
        ]
    },
    {
        slug: "tata-motors-sanand",
        name: "Tata Motors",
        industry: "Automotive",
        headquarters: "Sanand, Ahmedabad, Gujarat",
        indiaHubs: [
            "Sanand",
            "Ahmedabad",
            "Pune"
        ],
        website: "https://www.tatamotors.com",
        careersUrl: "https://www.tatamotors.com/careers/",
        atsType: "none",
        description: "Major EV and passenger vehicle manufacturing hub in Sanand, Ahmedabad.",
        techStack: [
            "Mechanical",
            "Automotive",
            "Embedded",
            "React",
            "Java"
        ]
    },
    {
        slug: "arvind-limited",
        name: "Arvind Limited",
        industry: "Textile & Apparel",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad",
            "Sanand",
            "Santej"
        ],
        isGujaratBased: true,
        website: "https://www.arvind.com",
        careersUrl: "https://www.arvind.com/careers",
        atsType: "none",
        description: "India's premier textile, apparel, and advanced materials conglomerate in Ahmedabad.",
        techStack: [
            "Textile Design",
            "CAD",
            "SAP",
            "E-commerce",
            "React"
        ]
    },
    {
        slug: "kiran-gems",
        name: "Kiran Gems",
        industry: "Diamond & Jewellery",
        headquarters: "Surat, Gujarat",
        indiaHubs: [
            "Surat",
            "Mumbai"
        ],
        isGujaratBased: true,
        website: "https://www.kirangems.com",
        careersUrl: "https://www.kirangems.com/careers",
        atsType: "none",
        description: "World's largest manufacturer of cut and polished diamonds with major operations in Surat.",
        techStack: [
            "ERP",
            "IT",
            "Operations",
            "Sales"
        ]
    },
    {
        slug: "adani-group",
        name: "Adani Group & Adani Ports",
        industry: "Logistics, Ports & Energy",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad",
            "Mundra",
            "Gandhidham",
            "Hazira",
            "Dahej"
        ],
        isGujaratBased: true,
        website: "https://www.adani.com",
        careersUrl: "https://www.adani.com/careers",
        atsType: "none",
        description: "Ports, logistics, green energy, and digital infrastructure conglomerate in Gujarat.",
        techStack: [
            "React",
            "Python",
            "Data Analytics",
            "SAP",
            "Cloud"
        ]
    },
    {
        slug: "infibeam-avenues",
        name: "Infibeam Avenues (CCAvenue)",
        industry: "Finance & Banking / Fintech",
        headquarters: "GIFT City, Gandhinagar, Gujarat",
        indiaHubs: [
            "Gandhinagar",
            "GIFT City",
            "Ahmedabad"
        ],
        isGujaratBased: true,
        website: "https://www.ia.ooo",
        careersUrl: "https://www.ia.ooo/careers",
        atsType: "none",
        description: "GIFT City fintech & digital payments company operating CCAvenue.",
        techStack: [
            "React",
            "JavaScript",
            "Java",
            "Node.js",
            "Payments"
        ]
    },
    {
        slug: "amul-gcmmf",
        name: "Amul (GCMMF)",
        industry: "Retail & FMCG",
        headquarters: "Anand, Gujarat",
        indiaHubs: [
            "Anand",
            "Ahmedabad",
            "Mehsana",
            "Gandhinagar"
        ],
        isGujaratBased: true,
        website: "https://amul.com",
        careersUrl: "https://amul.com/m/careers",
        atsType: "none",
        description: "India's largest dairy cooperative and FMCG brand headquartered in Anand, Gujarat.",
        techStack: [
            "SAP",
            "Supply Chain",
            "IT",
            "Digital Marketing"
        ]
    },
    {
        slug: "apollo-hospitals-gujarat",
        name: "Apollo Hospitals Ahmedabad",
        industry: "Healthcare",
        headquarters: "Ahmedabad & Gandhinagar, Gujarat",
        indiaHubs: [
            "Ahmedabad",
            "Gandhinagar"
        ],
        website: "https://www.apollohospitals.com",
        careersUrl: "https://www.apollohospitals.com/careers/",
        atsType: "none",
        description: "Multi-specialty healthcare network serving Ahmedabad and Gandhinagar.",
        techStack: [
            "Healthcare IT",
            "HIS",
            "Operations",
            "Data Analytics"
        ]
    },
    {
        slug: "communication-crafts",
        name: "Communication Crafts",
        industry: "Marketing & Digital Agency",
        headquarters: "Ahmedabad, Gujarat",
        indiaHubs: [
            "Ahmedabad"
        ],
        isGujaratBased: true,
        website: "https://www.communicationcrafts.com",
        careersUrl: "https://www.communicationcrafts.com/careers/",
        atsType: "none",
        description: "Full-service digital marketing, SEO, and web engineering agency in Ahmedabad.",
        techStack: [
            "Digital Marketing",
            "SEO",
            "React",
            "Next.js",
            "UI/UX"
        ]
    },
    {
        slug: "white-orange-software",
        name: "White Orange Software",
        industry: "IT & Software",
        headquarters: "Surat, Gujarat",
        indiaHubs: [
            "Surat"
        ],
        isGujaratBased: true,
        website: "https://whiteorangesoftware.com",
        careersUrl: "https://whiteorangesoftware.com/career/",
        atsType: "none",
        description: "Surat software development company hiring React, Next.js, PHP & mobile developers.",
        techStack: [
            "React",
            "Next.js",
            "PHP",
            "Laravel",
            "Node.js"
        ]
    },
    {
        slug: "logistic-infotech",
        name: "Logistic Infotech",
        industry: "IT & Software",
        headquarters: "Rajkot & Vadodara, Gujarat",
        indiaHubs: [
            "Rajkot",
            "Vadodara"
        ],
        isGujaratBased: true,
        website: "https://www.logisticinfotech.com",
        careersUrl: "https://www.logisticinfotech.com/careers/",
        atsType: "none",
        description: "Web, mobile, and React/Next.js software engineering firm in Rajkot & Vadodara.",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "Node.js",
            "Python"
        ]
    },
    // Verified Surat IT & Software Companies
    {
        slug: "netutechno",
        name: "NetuTechno",
        industry: "IT & Software",
        headquarters: "Surat, Gujarat",
        indiaHubs: [
            "Surat"
        ],
        isGujaratBased: true,
        website: "https://netutechno.com",
        careersUrl: "https://netutechno.com/careers",
        atsType: "none",
        description: "Engineering-first software development company in Surat.",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "Node.js",
            "Full Stack"
        ]
    },
    {
        slug: "codestarn",
        name: "CodeStarn",
        industry: "AI & Software Engineering",
        headquarters: "Surat, Gujarat",
        indiaHubs: [
            "Surat"
        ],
        isGujaratBased: true,
        website: "https://codestarn.com",
        careersUrl: "https://codestarn.com/career/",
        atsType: "none",
        description: "Surat-based AI, Frontend, React Native, and Full-Stack engineering studio.",
        techStack: [
            "AI",
            "React",
            "Next.js",
            "React Native",
            "Node.js",
            "DevOps"
        ]
    },
    {
        slug: "koli-infotech",
        name: "Koli Infotech",
        industry: "IT & Software",
        headquarters: "Surat, Gujarat",
        indiaHubs: [
            "Surat"
        ],
        isGujaratBased: true,
        website: "https://www.koliinfotech.com",
        careersUrl: "https://www.koliinfotech.com/careers",
        atsType: "none",
        description: "Surat software development company hiring React.js, Next.js & Node.js developers.",
        techStack: [
            "React.js",
            "Next.js",
            "Node.js",
            "Frontend",
            "JavaScript"
        ]
    },
    {
        slug: "cscode-tech",
        name: "CSCode Tech",
        industry: "IT & Software",
        headquarters: "Surat, Gujarat",
        indiaHubs: [
            "Surat"
        ],
        isGujaratBased: true,
        website: "https://www.cscodetech.com",
        careersUrl: "https://www.cscodetech.com/careers",
        atsType: "none",
        description: "Surat mobile and web engineering firm building Flutter, iOS, Android & Node.js apps.",
        techStack: [
            "Flutter",
            "Node.js",
            "Android",
            "iOS",
            "UI/UX"
        ]
    },
    {
        slug: "bitcoding-solutions",
        name: "BitCoding Solutions",
        industry: "IT & Software",
        headquarters: "Surat, Gujarat",
        indiaHubs: [
            "Surat"
        ],
        isGujaratBased: true,
        website: "https://bitcodingsolutions.com",
        careersUrl: "https://bitcodingsolutions.com/careers",
        atsType: "none",
        description: "Surat software & AI/ML engineering company working with React, Node, Python & Flutter.",
        techStack: [
            "React",
            "Node.js",
            "Python",
            "Flutter",
            "AI/ML"
        ]
    },
    {
        slug: "devnex-infotech",
        name: "Devnex Infotech",
        industry: "IT & Software",
        headquarters: "Surat, Gujarat",
        indiaHubs: [
            "Surat"
        ],
        isGujaratBased: true,
        website: "https://devnexinfotech.com",
        careersUrl: "https://devnexinfotech.com/careers.html",
        atsType: "none",
        description: "Surat web, mobile, and Shopify engineering company hiring React/Next.js & Flutter devs.",
        techStack: [
            "React",
            "Next.js",
            "React Native",
            "Flutter",
            "Node.js",
            "Shopify"
        ]
    },
    {
        slug: "dcpl-technology",
        name: "DCPL Technology",
        industry: "IT & Software",
        headquarters: "Surat, Gujarat",
        indiaHubs: [
            "Surat"
        ],
        isGujaratBased: true,
        website: "https://dcpltechnology.com",
        careersUrl: "https://dcpltechnology.com/careers",
        atsType: "none",
        description: "Surat-based technology solutions and software services company.",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "Node.js"
        ]
    }
];
}),"[project]/lib/job-sources/aggregators/jobiba.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "fetchJobibaJobs",
    ()=>fetchJobibaJobs,
    "isJobibaConfigured",
    ()=>isJobibaConfigured
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/locations.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/helpers.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$normalizers$2f$job$2d$normalizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/job-sources/normalizers/job-normalizer.ts [app-route] (ecmascript)");
;
;
;
;
function isJobibaConfigured() {
    return Boolean(process.env.JOBIBA_FEED_URL);
}
async function fetchJobibaJobs() {
    const feedUrl = process.env.JOBIBA_FEED_URL;
    if (!feedUrl) return [];
    const res = await fetch(feedUrl, {
        headers: {
            "User-Agent": "DevJobsFinder/1.0"
        },
        signal: AbortSignal.timeout(8000),
        cache: "no-store"
    });
    if (!res.ok) {
        throw new Error(`Jobiba Feed returned HTTP ${res.status}`);
    }
    const data = await res.json();
    const list = data.jobs ?? data.items ?? [];
    return list.filter((j)=>j.title && j.url).map((j, idx)=>{
        const locRaw = j.location || "Worldwide";
        const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseLocation"])(locRaw);
        const isRem = locRaw.toLowerCase().includes("remote");
        const { workMode, remoteScope } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifyRemoteScope"])(locRaw, isRem);
        const cleanDesc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stripHtml"])(j.description || "");
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$normalizers$2f$job$2d$normalizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeUnifiedJob"])({
            id: `jobiba-${j.id || idx}`,
            externalId: String(j.id || idx),
            title: j.title,
            company: j.company || "Employer",
            location: locRaw,
            country: parsed.country,
            state: parsed.state,
            city: parsed.city,
            jobType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeJobType"])(j.employment_type),
            workMode,
            remoteScope,
            experience: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["inferExperience"])(j.title, cleanDesc),
            salaryMin: null,
            salaryMax: null,
            currency: parsed.isIndia ? "INR" : "USD",
            description: cleanDesc,
            skills: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSkills"])(`${j.title} ${cleanDesc}`),
            postedAt: j.published_at || new Date().toISOString(),
            source: "Jobiba Feed",
            sourceUrl: j.url,
            applyUrl: j.apply_url || j.url,
            isRemote: isRem,
            isVerified: true
        }, "AUTHORIZED JOB FEED");
    });
}
}),"[project]/lib/job-sources/aggregators/yubhub.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "fetchYubHubJobs",
    ()=>fetchYubHubJobs,
    "isYubHubConfigured",
    ()=>isYubHubConfigured
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/locations.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/helpers.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$normalizers$2f$job$2d$normalizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/job-sources/normalizers/job-normalizer.ts [app-route] (ecmascript)");
;
;
;
;
function isYubHubConfigured() {
    return Boolean(process.env.YUBHUB_API_KEY && process.env.YUBHUB_API_URL);
}
async function fetchYubHubJobs() {
    const apiUrl = process.env.YUBHUB_API_URL;
    const apiKey = process.env.YUBHUB_API_KEY;
    if (!apiUrl || !apiKey) return [];
    const res = await fetch(apiUrl, {
        headers: {
            Authorization: `Bearer ${apiKey}`,
            "User-Agent": "DevJobsFinder/1.0"
        },
        signal: AbortSignal.timeout(8000),
        cache: "no-store"
    });
    if (!res.ok) {
        throw new Error(`YubHub API returned HTTP ${res.status}`);
    }
    const data = await res.json();
    const list = data.jobs ?? data.data ?? [];
    return list.filter((j)=>j.title && j.url).map((j, idx)=>{
        const locRaw = j.location || "Remote";
        const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseLocation"])(locRaw);
        const isRem = Boolean(j.remote) || locRaw.toLowerCase().includes("remote");
        const { workMode, remoteScope } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifyRemoteScope"])(locRaw, isRem);
        const cleanDesc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stripHtml"])(j.description || "");
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$normalizers$2f$job$2d$normalizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeUnifiedJob"])({
            id: `yubhub-${j.id || idx}`,
            externalId: String(j.id || idx),
            title: j.title,
            company: j.company || "Employer",
            location: locRaw,
            country: parsed.country,
            state: parsed.state,
            city: parsed.city,
            jobType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeJobType"])(j.job_type),
            workMode,
            remoteScope,
            experience: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["inferExperience"])(j.title, cleanDesc),
            salaryMin: null,
            salaryMax: null,
            currency: parsed.isIndia ? "INR" : "USD",
            description: cleanDesc,
            skills: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSkills"])(`${j.title} ${cleanDesc}`),
            postedAt: j.posted_at || new Date().toISOString(),
            source: "YubHub API",
            sourceUrl: j.url,
            applyUrl: j.apply_url || j.url,
            isRemote: isRem,
            isVerified: true
        }, "AUTHORIZED JOB FEED");
    });
}
}),"[project]/lib/job-sources/ats/ashby.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ASHBY_COMPANIES",
    ()=>ASHBY_COMPANIES,
    "fetchAshbyJobs",
    ()=>fetchAshbyJobs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/locations.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/helpers.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$normalizers$2f$job$2d$normalizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/job-sources/normalizers/job-normalizer.ts [app-route] (ecmascript)");
;
;
;
const ASHBY_COMPANIES = [
    {
        slug: "linear",
        name: "Linear",
        techStack: [
            "React",
            "TypeScript",
            "MobX",
            "Node.js"
        ]
    },
    {
        slug: "ramp",
        name: "Ramp",
        techStack: [
            "React",
            "TypeScript",
            "Next.js",
            "Python"
        ]
    },
    {
        slug: "replit",
        name: "Replit",
        techStack: [
            "React",
            "TypeScript",
            "Next.js",
            "Go"
        ]
    },
    {
        slug: "supabase",
        name: "Supabase",
        techStack: [
            "React",
            "Next.js",
            "TypeScript",
            "PostgreSQL"
        ]
    }
];
async function fetchAshbyJobs() {
    const results = await Promise.allSettled(ASHBY_COMPANIES.map(async (comp)=>{
        const res = await fetch(`https://api.ashbyhq.com/posting-api/job-board/${comp.slug}`, {
            headers: {
                "User-Agent": "DevJobsFinder/1.0"
            },
            signal: AbortSignal.timeout(8000),
            cache: "no-store"
        });
        if (!res.ok) return [];
        const data = await res.json();
        return (data.jobs ?? []).filter((j)=>/frontend|front-end|react|next|typescript|javascript|web|ui |fullstack|full-stack|software engineer/i.test(j.title)).slice(0, 12).map((j)=>{
            const locRaw = j.location || (j.isRemote ? "Remote" : "Global");
            const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseLocation"])(locRaw);
            const isRem = Boolean(j.isRemote) || locRaw.toLowerCase().includes("remote");
            const { workMode, remoteScope } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifyRemoteScope"])(locRaw, isRem);
            const desc = j.descriptionPlain || "";
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$normalizers$2f$job$2d$normalizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeUnifiedJob"])({
                id: `ashby-${comp.slug}-${j.id}`,
                externalId: j.id,
                title: j.title,
                company: comp.name,
                location: locRaw,
                country: parsed.country,
                state: parsed.state,
                city: parsed.city,
                jobType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeJobType"])(j.employmentType),
                workMode,
                remoteScope,
                experience: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["inferExperience"])(j.title, desc),
                salaryMin: null,
                salaryMax: null,
                currency: "USD",
                description: desc,
                skills: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSkills"])(`${j.title} ${desc}`, comp.techStack),
                postedAt: j.publishedAt || new Date().toISOString(),
                source: `${comp.name} Careers (Ashby)`,
                sourceUrl: j.jobUrl,
                applyUrl: j.applyUrl || j.jobUrl,
                isRemote: isRem,
                isVerified: true,
                isDirectCompany: true
            }, "DIRECT COMPANY CAREER");
        });
    }));
    const jobs = [];
    for (const r of results){
        if (r.status === "fulfilled") jobs.push(...r.value);
    }
    return jobs;
}
}),"[project]/lib/job-sources/ats/career-crawler.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "crawlGujaratCareerPages",
    ()=>crawlGujaratCareerPages,
    "getAllManagedCompanies",
    ()=>getAllManagedCompanies,
    "removeManagedCompany",
    ()=>removeManagedCompany,
    "upsertManagedCompany",
    ()=>upsertManagedCompany,
    "verifySingleCompanyCareerPage",
    ()=>verifySingleCompanyCareerPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$companies$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/companies.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/locations.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/helpers.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$normalizers$2f$job$2d$normalizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/job-sources/normalizers/job-normalizer.ts [app-route] (ecmascript)");
;
;
;
;
;
const companyRegistry = new Map(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$companies$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["COMPANY_DIRECTORY"].map((c)=>[
        c.slug,
        {
            ...c,
            careerCheckStatus: c.atsType && c.atsType !== "none" ? "verified" : "unchecked",
            discoveredJobsCount: 0,
            activeJobsCount: 0,
            expiredJobsCount: 0
        }
    ]));
function getAllManagedCompanies() {
    return Array.from(companyRegistry.values());
}
function upsertManagedCompany(company) {
    companyRegistry.set(company.slug, company);
    return company;
}
function removeManagedCompany(slug) {
    return companyRegistry.delete(slug);
}
function resolveCompanyGeo(company, locRaw) {
    const fallbackLoc = company.headquarters || "Gujarat, India";
    const hasExplicitLoc = Boolean(locRaw && locRaw.trim());
    const effectiveRaw = hasExplicitLoc ? locRaw.trim() : fallbackLoc;
    const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseLocation"])(effectiveRaw);
    // Never force Gujarat if the job's explicit location is another Indian state or foreign country
    const isDifferentLocation = hasExplicitLoc && (parsed.state && parsed.state.toLowerCase() !== "gujarat" || parsed.country && parsed.country !== "India" && parsed.country !== "Worldwide");
    const city = parsed.city || (isDifferentLocation ? "" : company.indiaHubs?.[0] || fallbackLoc.split(",")[0]?.trim() || "");
    const state = parsed.state || (isDifferentLocation ? "" : company.isGujaratBased ? "Gujarat" : "");
    const country = parsed.country || (company.isGujaratBased ? "India" : "India");
    return {
        location: effectiveRaw,
        city,
        state,
        country
    };
}
function extractJsonLdJobPostings(html, company) {
    const jobs = [];
    let expiredCount = 0;
    const scripts = html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
    for (const match of scripts){
        try {
            const parsed = JSON.parse(match[1].trim());
            const items = Array.isArray(parsed) ? parsed : parsed?.["@graph"] ? parsed["@graph"] : [
                parsed
            ];
            for (const item of items){
                const obj = item;
                const typeVal = Array.isArray(obj?.["@type"]) ? obj["@type"] : [
                    obj?.["@type"]
                ];
                if (!typeVal.includes("JobPosting") || !obj.title) continue;
                if (obj.validThrough) {
                    const expTs = new Date(obj.validThrough).getTime();
                    if (!Number.isNaN(expTs) && expTs < Date.now()) {
                        expiredCount++;
                        continue;
                    }
                }
                const firstLoc = Array.isArray(obj.jobLocation) ? obj.jobLocation[0] : obj.jobLocation;
                const rawLocStr = [
                    firstLoc?.address?.addressLocality,
                    firstLoc?.address?.addressRegion,
                    firstLoc?.address?.addressCountry
                ].filter(Boolean).join(", ");
                const geo = resolveCompanyGeo(company, rawLocStr);
                const isRem = geo.location.toLowerCase().includes("remote");
                const { workMode, remoteScope } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifyRemoteScope"])(geo.location, isRem);
                const cleanDesc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stripHtml"])(obj.description || "");
                const applyUrl = obj.url || company.careersUrl;
                jobs.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$normalizers$2f$job$2d$normalizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeUnifiedJob"])({
                    id: `career-${company.slug}-${Buffer.from(obj.title).toString("base64url").slice(0, 14)}`,
                    title: obj.title.trim(),
                    company: company.name,
                    location: geo.location,
                    country: geo.country,
                    state: geo.state,
                    city: geo.city,
                    jobType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeJobType"])(Array.isArray(obj.employmentType) ? obj.employmentType[0] : obj.employmentType),
                    workMode,
                    remoteScope,
                    experience: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["inferExperience"])(obj.title, cleanDesc),
                    salaryMin: null,
                    salaryMax: null,
                    currency: "INR",
                    description: cleanDesc,
                    skills: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSkills"])(`${obj.title} ${cleanDesc}`, company.techStack),
                    postedAt: obj.datePosted || new Date().toISOString(),
                    source: `${company.name} Official Careers`,
                    sourceUrl: company.careersUrl,
                    applyUrl,
                    isRemote: isRem,
                    isVerified: true,
                    isDirectCompany: true
                }, "DIRECT COMPANY CAREER"));
            }
        } catch  {
        // Ignore malformed JSON-LD blocks
        }
    }
    return {
        jobs,
        expiredCount
    };
}
const ROLE_HEADING_REGEX = /\b(developer|develoer|engineer|designer|architect|analyst|intern|specialist|consultant|tester|qa|devops)\b/i;
const MARKETING_NOISE_REGEX = /\b(build|scale|culture|environment|excellence|why join|about|ready to|hire|our team|current|openings|what we|how we)\b/i;
function extractHtmlJobListings(html, company) {
    const jobs = [];
    const seenTitles = new Set();
    const headingRegex = /<h([2-5])[^>]*>([\s\S]*?)<\/h\1>/gi;
    let match;
    while((match = headingRegex.exec(html)) !== null){
        const rawHeading = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stripHtml"])(match[2]);
        if (rawHeading.length < 6 || rawHeading.length > 95 || !ROLE_HEADING_REGEX.test(rawHeading) || MARKETING_NOISE_REGEX.test(rawHeading)) {
            continue;
        }
        const titleNorm = rawHeading.toLowerCase();
        if (seenTitles.has(titleNorm)) continue;
        seenTitles.add(titleNorm);
        // Extract nearby context after the heading for skills & experience
        const afterStart = match.index + match[0].length;
        const contextSnippet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stripHtml"])(html.slice(afterStart, afterStart + 900)).slice(0, 450);
        const geo = resolveCompanyGeo(company);
        const isRem = contextSnippet.toLowerCase().includes("remote");
        const { workMode, remoteScope } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifyRemoteScope"])(geo.location, isRem);
        jobs.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$normalizers$2f$job$2d$normalizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeUnifiedJob"])({
            id: `career-${company.slug}-${Buffer.from(rawHeading).toString("base64url").slice(0, 14)}`,
            title: rawHeading,
            company: company.name,
            location: geo.location,
            country: geo.country,
            state: geo.state,
            city: geo.city,
            jobType: rawHeading.toLowerCase().includes("intern") ? "Internship" : "Full-time",
            workMode,
            remoteScope,
            experience: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["inferExperience"])(rawHeading, contextSnippet),
            salaryMin: null,
            salaryMax: null,
            currency: "INR",
            description: contextSnippet || `${rawHeading} opening at ${company.name} (${geo.location}).`,
            skills: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSkills"])(`${rawHeading} ${contextSnippet}`, company.techStack),
            postedAt: new Date().toISOString(),
            source: `${company.name} Official Careers`,
            sourceUrl: company.careersUrl,
            applyUrl: company.careersUrl,
            isRemote: isRem,
            isVerified: true,
            isDirectCompany: true
        }, "DIRECT COMPANY CAREER"));
    }
    return jobs;
}
async function isRobotsAllowed(baseUrl, targetPath) {
    try {
        const origin = new URL(baseUrl).origin;
        const res = await fetch(`${origin}/robots.txt`, {
            headers: {
                "User-Agent": "DevJobsFinderBot/1.0"
            },
            signal: AbortSignal.timeout(2000),
            cache: "no-store"
        });
        if (!res.ok) return true;
        const text = await res.text();
        const lines = text.split("\n").map((l)=>l.trim());
        let inWildcard = false;
        for (const line of lines){
            if (/^user-agent:\s*\*/i.test(line)) {
                inWildcard = true;
            } else if (/^user-agent:/i.test(line)) {
                inWildcard = false;
            } else if (inWildcard && /^disallow:/i.test(line)) {
                const rule = line.split(":")[1]?.trim();
                if (rule && rule !== "/" && targetPath.startsWith(rule)) {
                    return false;
                }
                if (rule === "/") return false;
            }
        }
        return true;
    } catch  {
        return true;
    }
}
async function verifySingleCompanyCareerPage(slug) {
    const company = companyRegistry.get(slug);
    if (!company) {
        throw new Error(`Company ${slug} not found`);
    }
    const now = new Date().toISOString();
    try {
        const urlObj = new URL(company.careersUrl);
        const allowed = await isRobotsAllowed(company.careersUrl, urlObj.pathname);
        if (!allowed) {
            company.careerCheckStatus = "blocked";
            company.lastCheckedAt = now;
            company.lastError = "Disallowed by robots.txt";
            companyRegistry.set(slug, company);
            return {
                company,
                jobs: []
            };
        }
        const res = await fetch(company.careersUrl, {
            headers: {
                "User-Agent": "Mozilla/5.0 (compatible; DevJobsFinderBot/1.0)"
            },
            signal: AbortSignal.timeout(3500),
            cache: "no-store"
        });
        company.httpStatus = res.status;
        company.lastCheckedAt = now;
        if (res.status === 403 || res.status === 429) {
            company.careerCheckStatus = "blocked";
            company.lastError = `HTTP ${res.status} (Access restricted — direct link preserved)`;
            companyRegistry.set(slug, company);
            return {
                company,
                jobs: []
            };
        }
        if (!res.ok) {
            company.careerCheckStatus = "error";
            company.lastError = `HTTP ${res.status}`;
            companyRegistry.set(slug, company);
            return {
                company,
                jobs: []
            };
        }
        const html = await res.text();
        const { jobs: ldJobs, expiredCount } = extractJsonLdJobPostings(html, company);
        const extracted = ldJobs.length > 0 ? ldJobs : extractHtmlJobListings(html, company);
        company.careerCheckStatus = extracted.length > 0 ? "verified" : "accessible";
        company.lastSuccessfulCrawl = now;
        company.discoveredJobsCount = extracted.length + expiredCount;
        company.activeJobsCount = extracted.length;
        company.expiredJobsCount = expiredCount;
        company.lastError = undefined;
        companyRegistry.set(slug, company);
        return {
            company,
            jobs: extracted
        };
    } catch (err) {
        company.careerCheckStatus = "error";
        company.lastCheckedAt = now;
        company.lastError = err instanceof Error ? err.message : "Network error";
        companyRegistry.set(slug, company);
        return {
            company,
            jobs: []
        };
    }
}
async function crawlGujaratCareerPages() {
    const gujaratCompanies = getAllManagedCompanies().filter((c)=>c.isGujaratBased && c.atsType === "none");
    // Prioritize Surat companies first, then other Gujarat companies in batches of 8
    const sorted = [
        ...gujaratCompanies
    ].sort((a, b)=>{
        const aSurat = a.indiaHubs.includes("Surat") ? 1 : 0;
        const bSurat = b.indiaHubs.includes("Surat") ? 1 : 0;
        return bSurat - aSurat;
    });
    const jobs = [];
    const batchSize = 16;
    for(let i = 0; i < sorted.length; i += batchSize){
        const batch = sorted.slice(i, i + batchSize);
        const results = await Promise.allSettled(batch.map((c)=>verifySingleCompanyCareerPage(c.slug)));
        for (const r of results){
            if (r.status === "fulfilled") {
                jobs.push(...r.value.jobs);
            }
        }
    }
    return jobs;
}
}),"[project]/lib/job-sources/normalizers/job-normalizer.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "normalizeUnifiedJob",
    ()=>normalizeUnifiedJob
]);
function isValidHttpUrl(urlStr) {
    if (!urlStr) return false;
    try {
        const u = new URL(urlStr);
        return u.protocol === "https:" || u.protocol === "http:";
    } catch  {
        return false;
    }
}
function normalizeUnifiedJob(job, sourceCategory = "LIVE API") {
    const nowIso = new Date().toISOString();
    const hasValidApply = isValidHttpUrl(job.applyUrl);
    const status = job.status === "expired" ? "expired" : !hasValidApply ? "expired" : "active";
    return {
        ...job,
        externalId: job.externalId || job.id,
        companyLogo: job.companyLogo ?? null,
        employmentType: job.employmentType || job.jobType,
        sourceCategory: job.sourceCategory || sourceCategory,
        lastVerifiedAt: job.lastVerifiedAt || nowIso,
        isVerified: Boolean(job.isVerified && hasValidApply),
        status
    };
}
}),"[project]/lib/job-sources/search/location-matcher.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "isGujaratLocation",
    ()=>isGujaratLocation,
    "matchesCityFilter",
    ()=>matchesCityFilter,
    "matchesStateFilter",
    ()=>matchesStateFilter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/locations.ts [app-route] (ecmascript)");
;
const CITY_ALIASES = {
    surat: [
        "surat",
        "vesu",
        "piplod",
        "adajan",
        "hazira",
        "katargam",
        "udhna",
        "varachha",
        "dumas",
        "3950"
    ],
    ahmedabad: [
        "ahmedabad",
        "amdavad",
        "sg highway",
        "prahlad nagar",
        "bopal",
        "satellite",
        "navrangpura",
        "sanand",
        "santej",
        "cg road",
        "3800"
    ],
    gandhinagar: [
        "gandhinagar",
        "gift city",
        "infocity",
        "koba",
        "3820"
    ],
    "gift city": [
        "gift city",
        "gandhinagar",
        "382355"
    ],
    vadodara: [
        "vadodara",
        "baroda",
        "alkapuri",
        "makarpura",
        "halol",
        "gotri",
        "manjalpur",
        "3900"
    ],
    rajkot: [
        "rajkot",
        "shapar",
        "metoda",
        "kalawad",
        "150 feet ring",
        "3600"
    ],
    bharuch: [
        "bharuch",
        "ankleshwar",
        "dahej",
        "jhagadia",
        "3920",
        "3930"
    ],
    ankleshwar: [
        "ankleshwar",
        "bharuch",
        "jhagadia",
        "3930"
    ],
    vapi: [
        "vapi",
        "valsad",
        "silvassa",
        "daman",
        "3961"
    ],
    bhavnagar: [
        "bhavnagar",
        "3640"
    ],
    jamnagar: [
        "jamnagar",
        "3610"
    ],
    morbi: [
        "morbi",
        "wankaner",
        "3636"
    ],
    mehsana: [
        "mehsana",
        "mahesana",
        "hansalpur",
        "3840"
    ],
    anand: [
        "anand",
        "vidyanagar",
        "karamsad",
        "3880"
    ],
    navsari: [
        "navsari",
        "3964"
    ],
    junagadh: [
        "junagadh",
        "3620"
    ],
    gandhidham: [
        "gandhidham",
        "mundra",
        "kutch",
        "anjar",
        "3702"
    ],
    bangalore: [
        "bangalore",
        "bengaluru",
        "whitefield",
        "koramangala",
        "indiranagar",
        "5600"
    ],
    gurugram: [
        "gurugram",
        "gurgaon",
        "cyber city",
        "1220"
    ],
    mumbai: [
        "mumbai",
        "andheri",
        "powai",
        "bkc",
        "lower parel",
        "4000"
    ],
    pune: [
        "pune",
        "hinjewadi",
        "baner",
        "kharadi",
        "magarpatta",
        "4110"
    ]
};
const GUJARAT_CITIES = (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["INDIA_STATES"].find((s)=>s.slug === "gujarat")?.cities || []).map((c)=>c.toLowerCase());
function matchesStateFilter(job, stateFilter) {
    const target = stateFilter.toLowerCase().trim();
    if (!target || target === "all") return true;
    const hay = `${job.state} ${job.city} ${job.location}`.toLowerCase();
    if (job.state.toLowerCase() === target || hay.includes(target)) {
        return true;
    }
    const stateObj = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["INDIA_STATES"].find((s)=>s.name.toLowerCase() === target || s.slug === target);
    if (!stateObj) return false;
    for (const city of stateObj.cities){
        const cityLower = city.toLowerCase();
        const aliases = CITY_ALIASES[cityLower] || [
            cityLower
        ];
        if (aliases.some((a)=>hay.includes(a))) {
            return true;
        }
    }
    return false;
}
function matchesCityFilter(job, cityFilter) {
    const target = cityFilter.toLowerCase().trim();
    if (!target || target === "all") return true;
    const hay = `${job.city} ${job.location}`.toLowerCase();
    if (job.city.toLowerCase() === target || hay.includes(target)) {
        return true;
    }
    const aliases = CITY_ALIASES[target];
    if (aliases && aliases.some((a)=>hay.includes(a))) {
        return true;
    }
    return false;
}
function isGujaratLocation(job) {
    if (job.state.toLowerCase() === "gujarat") return true;
    const hay = `${job.city} ${job.location}`.toLowerCase();
    if (hay.includes("gujarat")) return true;
    for (const c of GUJARAT_CITIES){
        const aliases = CITY_ALIASES[c] || [
            c
        ];
        if (aliases.some((a)=>hay.includes(a))) return true;
    }
    return false;
}
}),"[project]/lib/job-sources/search/query-engine.ts [app-route] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([
    "parseSearchQuery",
    ()=>parseSearchQuery,
    "scoreGujaratFirstRelevance",
    ()=>scoreGujaratFirstRelevance
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/locations.ts [app-route] (ecmascript)");
;
;
const SYNONYM_GROUPS = [
    [
        "react",
        "react.js",
        "reactjs",
        "frontend",
        "front-end",
        "next.js",
        "nextjs",
        "javascript",
        "typescript",
        "ui developer"
    ],
    [
        "next.js",
        "nextjs",
        "react",
        "react.js",
        "frontend",
        "full stack",
        "fullstack"
    ],
    [
        "node.js",
        "nodejs",
        "node",
        "backend",
        "express",
        "nestjs"
    ],
    [
        "flutter",
        "develoer",
        "mobile engineer",
        "dart",
        "react native"
    ],
    [
        "ai",
        "ai/ml",
        "ml",
        "machine learning",
        "llm",
        "agent",
        "artificial intelligence"
    ],
    [
        "full stack",
        "fullstack",
        "full-stack",
        "mern",
        "software developer",
        "software engineer"
    ],
    [
        "software developer",
        "software engineer",
        "full stack",
        "fullstack",
        "web developer",
        "programmer"
    ],
    [
        "python",
        "django",
        "flask",
        "fastapi"
    ],
    [
        "java",
        "spring",
        "spring boot",
        "j2ee"
    ],
    [
        "data analyst",
        "business analyst",
        "analytics",
        "power bi",
        "tableau",
        "sql"
    ],
    [
        "php",
        "laravel",
        "wordpress",
        "symfony"
    ],
    [
        "digital marketing",
        "seo",
        "sem",
        "performance marketing",
        "social media"
    ],
    [
        "mechanical",
        "cad",
        "solidworks",
        "autocad",
        "cnc",
        "manufacturing"
    ],
    [
        "textile",
        "apparel",
        "fashion",
        "garment",
        "jacquard"
    ],
    [
        "chemical",
        "process engineer",
        "pharma",
        "pharmaceutical"
    ],
    [
        "fresher",
        "junior",
        "entry level",
        "entry-level",
        "intern",
        "internship",
        "trainee",
        "0-1",
        "0-2",
        "0-3"
    ]
];
const GUJARAT_CITIES_LOWER = (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$locations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["INDIA_STATES"].find((s)=>s.slug === "gujarat")?.cities || []).map((c)=>c.toLowerCase());
const GENERIC_ROLE_WORDS = new Set([
    "developer",
    "engineer",
    "executive",
    "designer",
    "analyst",
    "manager",
    "lead",
    "senior",
    "junior"
]);
function parseSearchQuery(rawQuery) {
    const clean = rawQuery.trim().toLowerCase();
    const tokens = clean.split(/\s+/).filter((t)=>t && t !== "jobs" && t !== "in");
    const locationTerms = [];
    const roleTerms = [];
    let wantsRemote = false;
    let wantsGujarat = false;
    for (const tok of tokens){
        if (tok === "remote") {
            wantsRemote = true;
            continue;
        }
        if (tok === "gujarat") {
            wantsGujarat = true;
            locationTerms.push("gujarat");
            continue;
        }
        if (GUJARAT_CITIES_LOWER.some((c)=>c === tok || c.includes(tok))) {
            wantsGujarat = true;
            locationTerms.push(tok);
            continue;
        }
        if (tok === "india") {
            locationTerms.push("india");
            continue;
        }
        roleTerms.push(tok);
    }
    const domainTerms = roleTerms.filter((t)=>!GENERIC_ROLE_WORDS.has(t));
    const effectiveRoleTerms = domainTerms.length > 0 ? domainTerms : roleTerms;
    const expanded = new Set(effectiveRoleTerms);
    const fullRolePhrase = roleTerms.join(" ");
    for (const group of SYNONYM_GROUPS){
        const matchesGroup = group.some((term)=>fullRolePhrase && (fullRolePhrase.includes(term) || term.includes(fullRolePhrase)) || effectiveRoleTerms.some((rt)=>term.includes(rt) || rt.includes(term)));
        if (matchesGroup) {
            for (const term of group)expanded.add(term);
        }
    }
    return {
        raw: clean,
        locationTerms,
        roleTerms: effectiveRoleTerms,
        expandedRoleTerms: Array.from(expanded),
        wantsRemote,
        wantsGujarat
    };
}
function scoreGujaratFirstRelevance(job, parsed) {
    let score = 0;
    const titleLower = job.title.toLowerCase();
    const hay = `${job.title} ${job.company} ${job.skills.join(" ")} ${job.description.slice(0, 500)}`.toLowerCase();
    const locLower = `${job.location} ${job.city} ${job.state} ${job.country}`.toLowerCase();
    // 1. Exact role terms match (+35)
    if (parsed.roleTerms.length > 0) {
        const exactHits = parsed.roleTerms.filter((t)=>titleLower.includes(t)).length;
        if (exactHits === parsed.roleTerms.length) {
            score += 35;
        } else if (exactHits > 0) {
            score += 22;
        } else {
            const synonymHits = parsed.expandedRoleTerms.filter((t)=>hay.includes(t)).length;
            if (synonymHits > 0) {
                score += Math.min(20, 10 + synonymHits * 3);
            } else {
                // Role did not match at all
                return -1;
            }
        }
    } else if (parsed.raw) {
        // Query had only generic words like "Developer" or "Engineer"
        const genericWords = parsed.raw.split(/\s+/).filter((t)=>t && !parsed.locationTerms.includes(t));
        if (genericWords.length > 0 && !genericWords.some((w)=>hay.includes(w))) {
            return -1;
        }
        score += 15;
    }
    // 2. Location matching & Gujarat-first priority
    if (parsed.locationTerms.length > 0) {
        const exactLocMatch = parsed.locationTerms.some((lt)=>locLower.includes(lt));
        if (exactLocMatch) {
            score += 30;
        } else if (parsed.wantsGujarat && (job.state.toLowerCase() === "gujarat" || GUJARAT_CITIES_LOWER.some((c)=>locLower.includes(c)))) {
            score += 20;
        } else if (job.country === "India") {
            score += 10;
        } else if (job.isRemote && (job.remoteScope === "Worldwide" || job.country === "Worldwide")) {
            score += 8;
        } else {
            // Requested a specific location (e.g. Surat) and job is neither there, nor India, nor worldwide remote
            return -1;
        }
    } else {
        // Default Gujarat-first boost even on general searches
        if (job.state.toLowerCase() === "gujarat" || GUJARAT_CITIES_LOWER.some((c)=>locLower.includes(c))) {
            score += 25;
        } else if (job.country === "India") {
            score += 12;
        } else if (job.isRemote && job.remoteScope === "Worldwide") {
            score += 6;
        }
    }
    // 3. Remote preference
    if (parsed.wantsRemote) {
        if (!job.isRemote && job.workMode !== "Remote") return -1;
        score += 10;
    }
    // 4. Official company career / ATS source-quality advantage
    if (job.isDirectCompany || job.sourceCategory === "DIRECT COMPANY CAREER") {
        score += 12;
    }
    return score;
}
}),"[project]/lib/jobs-sync.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "computeDashboardStats",
    ()=>computeDashboardStats,
    "getJobById",
    ()=>getJobById,
    "getSyncLogs",
    ()=>getSyncLogs,
    "setSourceEnabled",
    ()=>setSourceEnabled,
    "syncAllJobs",
    ()=>syncAllJobs,
    "testSourceConnection",
    ()=>testSourceConnection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$remotive$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/remotive.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$arbeitnow$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/arbeitnow.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$jobicy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/jobicy.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$remoteok$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/remoteok.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$ats$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/ats.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$adzuna$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/adzuna.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$themuse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/themuse.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$usajobs$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/adapters/usajobs.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$ats$2f$ashby$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/job-sources/ats/ashby.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$ats$2f$career$2d$crawler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/job-sources/ats/career-crawler.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$aggregators$2f$yubhub$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/job-sources/aggregators/yubhub.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$aggregators$2f$jobiba$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/job-sources/aggregators/jobiba.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$normalizers$2f$job$2d$normalizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/job-sources/normalizers/job-normalizer.ts [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
const SOURCE_DEFINITIONS = [
    {
        id: "remotive",
        name: "Remotive API",
        category: "International & Remote API",
        sourceCategory: "LIVE API",
        apiUrl: "https://remotive.com/api/remote-jobs",
        pricing: "Free",
        keyRequired: false,
        isConfigured: ()=>true,
        fetcher: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$remotive$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchRemotiveJobs"]
    },
    {
        id: "arbeitnow",
        name: "Arbeitnow API",
        category: "International & Remote API",
        sourceCategory: "LIVE API",
        apiUrl: "https://www.arbeitnow.com/api/job-board-api",
        pricing: "Free",
        keyRequired: false,
        isConfigured: ()=>true,
        fetcher: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$arbeitnow$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchArbeitnowJobs"]
    },
    {
        id: "jobicy",
        name: "Jobicy API",
        category: "International & Remote API",
        sourceCategory: "LIVE API",
        apiUrl: "https://jobicy.com/api/v2/remote-jobs",
        pricing: "Free",
        keyRequired: false,
        isConfigured: ()=>true,
        fetcher: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$jobicy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchJobicyJobs"]
    },
    {
        id: "remoteok",
        name: "Remote OK API",
        category: "International & Remote API",
        sourceCategory: "LIVE API",
        apiUrl: "https://remoteok.com/api",
        pricing: "Free",
        keyRequired: false,
        isConfigured: ()=>true,
        fetcher: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$remoteok$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchRemoteOKJobs"]
    },
    {
        id: "company-ats",
        name: "Greenhouse & Lever ATS",
        category: "Direct Company ATS",
        sourceCategory: "DIRECT COMPANY CAREER",
        apiUrl: "https://boards-api.greenhouse.io & https://api.lever.co",
        pricing: "Public ATS",
        keyRequired: false,
        isConfigured: ()=>true,
        fetcher: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$ats$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchCompanyAtsJobs"]
    },
    {
        id: "ashby-ats",
        name: "Ashby Public Job Boards",
        category: "Direct Company ATS",
        sourceCategory: "DIRECT COMPANY CAREER",
        apiUrl: "https://api.ashbyhq.com/posting-api/job-board/{slug}",
        pricing: "Public ATS",
        keyRequired: false,
        isConfigured: ()=>true,
        fetcher: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$ats$2f$ashby$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchAshbyJobs"]
    },
    {
        id: "gujarat-career-crawler",
        name: "Gujarat Official Career Pages (JSON-LD & Robots-Safe)",
        category: "Direct Company ATS",
        sourceCategory: "DIRECT COMPANY CAREER",
        apiUrl: "Official Gujarat Company Career URLs",
        pricing: "Free",
        keyRequired: false,
        isConfigured: ()=>true,
        fetcher: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$ats$2f$career$2d$crawler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["crawlGujaratCareerPages"]
    },
    {
        id: "themuse",
        name: "The Muse API",
        category: "International & Remote API",
        sourceCategory: "LIVE API",
        apiUrl: "https://www.themuse.com/api/public/jobs",
        pricing: "Free Tier / Paid",
        keyRequired: true,
        isConfigured: ()=>true,
        fetcher: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$themuse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchTheMuseJobs"]
    },
    {
        id: "adzuna",
        name: "Adzuna API (India & Global)",
        category: "Authorized Job Feed",
        sourceCategory: "AUTHORIZED JOB FEED",
        apiUrl: "https://api.adzuna.com/v1/api/jobs",
        pricing: "Free Tier / Paid",
        keyRequired: true,
        isConfigured: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$adzuna$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isAdzunaConfigured"],
        fetcher: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$adzuna$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchAdzunaJobs"]
    },
    {
        id: "usajobs",
        name: "USAJOBS API",
        category: "Authorized Job Feed",
        sourceCategory: "AUTHORIZED JOB FEED",
        apiUrl: "https://data.usajobs.gov/api/search",
        pricing: "Free",
        keyRequired: true,
        isConfigured: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$usajobs$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isUsaJobsConfigured"],
        fetcher: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$adapters$2f$usajobs$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchUsaJobs"]
    },
    {
        id: "yubhub",
        name: "YubHub API",
        category: "Authorized Job Feed",
        sourceCategory: "AUTHORIZED JOB FEED",
        apiUrl: "https://yubhub.co/api/",
        pricing: "Free Tier / Paid",
        keyRequired: true,
        isConfigured: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$aggregators$2f$yubhub$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isYubHubConfigured"],
        fetcher: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$aggregators$2f$yubhub$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchYubHubJobs"]
    },
    {
        id: "jobiba",
        name: "Jobiba Feeds",
        category: "Authorized Job Feed",
        sourceCategory: "AUTHORIZED JOB FEED",
        apiUrl: "https://jobiba.com/job-feeds",
        pricing: "Free Tier / Paid",
        keyRequired: true,
        isConfigured: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$aggregators$2f$jobiba$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isJobibaConfigured"],
        fetcher: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$aggregators$2f$jobiba$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchJobibaJobs"]
    }
];
const CACHE_TTL_MS = 10 * 60 * 1000;
const RATE_LIMIT_COOLDOWN_MS = 10 * 1000;
let syncCache = null;
let inflightSync = null;
let lastForceSyncAt = 0;
const enabledSources = new Map(SOURCE_DEFINITIONS.map((s)=>[
        s.id,
        true
    ]));
const lastSuccessMap = new Map();
const syncLogs = [];
function appendLog(entry) {
    syncLogs.unshift({
        ...entry,
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toISOString()
    });
    if (syncLogs.length > 80) syncLogs.length = 80;
}
let lastDuplicateCount = 0;
function deduplicateJobs(jobs) {
    const seen = new Map();
    let dupes = 0;
    for (const job of jobs){
        const key = `${job.title.toLowerCase().replace(/\s+/g, " ").trim()}::${job.company.toLowerCase().replace(/\s+/g, " ").trim()}`;
        const existing = seen.get(key);
        if (!existing) {
            seen.set(key, job);
        } else {
            dupes++;
            if (job.isDirectCompany && !existing.isDirectCompany) {
                seen.set(key, job);
            }
        }
    }
    lastDuplicateCount = dupes;
    return Array.from(seen.values()).sort((a, b)=>new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime());
}
async function fetchWithRetry(fn, retries = 1) {
    let lastErr;
    for(let i = 0; i <= retries; i++){
        try {
            return await fn();
        } catch (err) {
            lastErr = err;
        }
    }
    throw lastErr;
}
async function runSource(def) {
    const now = new Date().toISOString();
    const isEnabled = enabledSources.get(def.id) ?? true;
    if (!isEnabled) {
        return {
            jobs: [],
            status: {
                id: def.id,
                name: def.name,
                category: def.category,
                apiUrl: def.apiUrl,
                pricing: def.pricing,
                keyRequired: def.keyRequired,
                enabled: false,
                status: "disabled",
                jobCount: 0,
                lastSyncedAt: now,
                lastSuccessfulFetch: lastSuccessMap.get(def.id) ?? null,
                error: "Disabled by admin"
            }
        };
    }
    if (def.keyRequired && !def.isConfigured()) {
        return {
            jobs: [],
            status: {
                id: def.id,
                name: def.name,
                category: def.category,
                apiUrl: def.apiUrl,
                pricing: def.pricing,
                keyRequired: true,
                requiresKey: true,
                enabled: true,
                status: "unconfigured",
                jobCount: 0,
                lastSyncedAt: now,
                lastSuccessfulFetch: lastSuccessMap.get(def.id) ?? null,
                error: "API key / feed URL not configured in .env.local"
            }
        };
    }
    const start = Date.now();
    try {
        const rawJobs = await fetchWithRetry(def.fetcher, 1);
        const jobs = rawJobs.map((j)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$normalizers$2f$job$2d$normalizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeUnifiedJob"])(j, def.sourceCategory));
        const latencyMs = Date.now() - start;
        const finishedAt = new Date().toISOString();
        if (jobs.length > 0) {
            lastSuccessMap.set(def.id, finishedAt);
        }
        appendLog({
            sourceId: def.id,
            sourceName: def.name,
            status: jobs.length > 0 ? "success" : "skipped",
            fetchedCount: jobs.length,
            latencyMs,
            message: jobs.length > 0 ? `Fetched ${jobs.length} verified jobs` : "Endpoint responded with 0 matching jobs"
        });
        return {
            jobs,
            status: {
                id: def.id,
                name: def.name,
                category: def.category,
                apiUrl: def.apiUrl,
                pricing: def.pricing,
                keyRequired: def.keyRequired,
                enabled: true,
                status: jobs.length > 0 ? "healthy" : "degraded",
                jobCount: jobs.length,
                lastSyncedAt: finishedAt,
                lastSuccessfulFetch: lastSuccessMap.get(def.id) ?? null,
                latencyMs
            }
        };
    } catch (err) {
        const latencyMs = Date.now() - start;
        const message = err instanceof Error ? err.message : "Unknown error";
        appendLog({
            sourceId: def.id,
            sourceName: def.name,
            status: "error",
            fetchedCount: 0,
            latencyMs,
            message
        });
        return {
            jobs: [],
            status: {
                id: def.id,
                name: def.name,
                category: def.category,
                apiUrl: def.apiUrl,
                pricing: def.pricing,
                keyRequired: def.keyRequired,
                enabled: true,
                status: "error",
                jobCount: 0,
                lastSyncedAt: new Date().toISOString(),
                lastSuccessfulFetch: lastSuccessMap.get(def.id) ?? null,
                latencyMs,
                error: message
            }
        };
    }
}
async function syncAllJobs(force = false) {
    if (!force && syncCache && Date.now() < syncCache.expiresAt) {
        return syncCache;
    }
    if (force && syncCache && Date.now() - lastForceSyncAt < RATE_LIMIT_COOLDOWN_MS) {
        return syncCache;
    }
    if (inflightSync) {
        return inflightSync;
    }
    if (force) {
        lastForceSyncAt = Date.now();
    }
    inflightSync = (async ()=>{
        const results = await Promise.all(SOURCE_DEFINITIONS.map(runSource));
        const combined = results.flatMap((r)=>r.jobs);
        const deduped = deduplicateJobs(combined);
        const sources = results.map((r)=>r.status);
        const nowIso = new Date().toISOString();
        syncCache = {
            jobs: deduped,
            sources,
            lastSyncedAt: nowIso,
            expiresAt: Date.now() + CACHE_TTL_MS
        };
        inflightSync = null;
        return syncCache;
    })();
    return inflightSync;
}
function setSourceEnabled(id, enabled) {
    enabledSources.set(id, enabled);
    syncCache = null; // invalidate cache so next read reflects toggle
}
async function testSourceConnection(id) {
    const def = SOURCE_DEFINITIONS.find((s)=>s.id === id);
    if (!def) return null;
    const { status } = await runSource(def);
    return status;
}
function getSyncLogs() {
    return syncLogs;
}
async function getJobById(id) {
    const { jobs } = await syncAllJobs();
    return jobs.find((j)=>j.id === id) ?? null;
}
function computeDashboardStats(jobs) {
    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const companies = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$job$2d$sources$2f$ats$2f$career$2d$crawler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAllManagedCompanies"])();
    const suratJobs = jobs.filter((j)=>`${j.location} ${j.city}`.toLowerCase().includes("surat")).length;
    const ahmedabadJobs = jobs.filter((j)=>`${j.location} ${j.city}`.toLowerCase().includes("ahmedabad")).length;
    const jobsByCity = {};
    for (const j of jobs){
        const cityKey = j.city || j.country || "Remote / Other";
        jobsByCity[cityKey] = (jobsByCity[cityKey] || 0) + 1;
    }
    const companiesByIndustry = {};
    for (const c of companies){
        companiesByIndustry[c.industry] = (companiesByIndustry[c.industry] || 0) + 1;
    }
    return {
        totalJobs: jobs.length,
        indiaJobs: jobs.filter((j)=>j.country === "India").length,
        gujaratJobs: jobs.filter((j)=>j.state.toLowerCase() === "gujarat" || /gujarat|ahmedabad|surat|vadodara|gandhinagar|gift city|rajkot|ankleshwar|vapi|bharuch|morbi/i.test(j.location)).length,
        suratJobs,
        ahmedabadJobs,
        remoteJobs: jobs.filter((j)=>j.isRemote || j.workMode === "Remote").length,
        internationalJobs: jobs.filter((j)=>j.country !== "India").length,
        directCompanyJobs: jobs.filter((j)=>j.isDirectCompany).length,
        recentJobs: jobs.filter((j)=>new Date(j.postedAt).getTime() >= sevenDaysAgo).length,
        worldwideRemoteFromIndia: jobs.filter((j)=>j.isRemote && (j.remoteScope === "Worldwide" || j.country === "Worldwide" || j.country === "India")).length,
        totalCompanies: companies.length,
        indexedCareerPages: companies.filter((c)=>Boolean(c.careersUrl)).length,
        failedCareerChecks: companies.filter((c)=>c.careerCheckStatus === "error" || c.careerCheckStatus === "blocked").length,
        duplicateJobs: lastDuplicateCount,
        expiredJobs: jobs.filter((j)=>j.status === "expired").length,
        jobsByCity,
        companiesByIndustry
    };
}
}),"[project]/lib/locations.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "INDIA_STATES",
    ()=>INDIA_STATES,
    "INTERNATIONAL_COUNTRIES",
    ()=>INTERNATIONAL_COUNTRIES,
    "PRIMARY_JOB_KEYWORDS",
    ()=>PRIMARY_JOB_KEYWORDS,
    "parseLocation",
    ()=>parseLocation
]);
const INDIA_STATES = [
    {
        slug: "gujarat",
        name: "Gujarat",
        priority: true,
        cities: [
            "Surat",
            "Ahmedabad",
            "Vadodara",
            "Rajkot",
            "Gandhinagar",
            "GIFT City",
            "Vapi",
            "Ankleshwar",
            "Bharuch",
            "Bhavnagar",
            "Jamnagar",
            "Morbi",
            "Mehsana",
            "Anand",
            "Navsari",
            "Junagadh",
            "Gandhidham",
            "Hazira",
            "Sanand",
            "Dahej",
            "Halol",
            "Mundra",
            "Valsad",
            "Nadiad",
            "Palanpur",
            "Porbandar"
        ]
    },
    {
        slug: "maharashtra",
        name: "Maharashtra",
        priority: true,
        cities: [
            "Mumbai",
            "Pune",
            "Navi Mumbai",
            "Thane",
            "Nagpur",
            "Nashik"
        ]
    },
    {
        slug: "karnataka",
        name: "Karnataka",
        priority: true,
        cities: [
            "Bangalore",
            "Bengaluru",
            "Mysore",
            "Mangalore",
            "Hubli"
        ]
    },
    {
        slug: "telangana",
        name: "Telangana",
        priority: true,
        cities: [
            "Hyderabad",
            "Warangal",
            "Secunderabad"
        ]
    },
    {
        slug: "tamil-nadu",
        name: "Tamil Nadu",
        priority: true,
        cities: [
            "Chennai",
            "Coimbatore",
            "Madurai",
            "Trichy"
        ]
    },
    {
        slug: "uttar-pradesh",
        name: "Uttar Pradesh",
        priority: true,
        cities: [
            "Noida",
            "Greater Noida",
            "Lucknow",
            "Kanpur",
            "Ghaziabad"
        ]
    },
    {
        slug: "haryana",
        name: "Haryana",
        priority: true,
        cities: [
            "Gurugram",
            "Gurgaon",
            "Faridabad",
            "Panchkula"
        ]
    },
    {
        slug: "delhi",
        name: "Delhi",
        priority: true,
        cities: [
            "New Delhi",
            "Delhi"
        ]
    },
    {
        slug: "kerala",
        name: "Kerala",
        priority: true,
        cities: [
            "Kochi",
            "Thiruvananthapuram",
            "Kozhikode",
            "Thrissur"
        ]
    },
    {
        slug: "madhya-pradesh",
        name: "Madhya Pradesh",
        cities: [
            "Indore",
            "Bhopal",
            "Gwalior",
            "Jabalpur"
        ]
    },
    {
        slug: "rajasthan",
        name: "Rajasthan",
        cities: [
            "Jaipur",
            "Udaipur",
            "Jodhpur",
            "Kota"
        ]
    },
    {
        slug: "west-bengal",
        name: "West Bengal",
        cities: [
            "Kolkata",
            "Siliguri",
            "Durgapur"
        ]
    },
    {
        slug: "chandigarh",
        name: "Chandigarh",
        cities: [
            "Chandigarh"
        ]
    },
    {
        slug: "odisha",
        name: "Odisha",
        cities: [
            "Bhubaneswar",
            "Cuttack",
            "Rourkela"
        ]
    },
    {
        slug: "andhra-pradesh",
        name: "Andhra Pradesh",
        cities: [
            "Visakhapatnam",
            "Vijayawada",
            "Tirupati"
        ]
    },
    {
        slug: "arunachal-pradesh",
        name: "Arunachal Pradesh",
        cities: [
            "Itanagar"
        ]
    },
    {
        slug: "assam",
        name: "Assam",
        cities: [
            "Guwahati",
            "Dibrugarh"
        ]
    },
    {
        slug: "bihar",
        name: "Bihar",
        cities: [
            "Patna",
            "Gaya"
        ]
    },
    {
        slug: "chhattisgarh",
        name: "Chhattisgarh",
        cities: [
            "Raipur",
            "Bhilai"
        ]
    },
    {
        slug: "goa",
        name: "Goa",
        cities: [
            "Panaji",
            "Margao"
        ]
    },
    {
        slug: "himachal-pradesh",
        name: "Himachal Pradesh",
        cities: [
            "Shimla",
            "Dharamshala"
        ]
    },
    {
        slug: "jharkhand",
        name: "Jharkhand",
        cities: [
            "Ranchi",
            "Jamshedpur"
        ]
    },
    {
        slug: "manipur",
        name: "Manipur",
        cities: [
            "Imphal"
        ]
    },
    {
        slug: "meghalaya",
        name: "Meghalaya",
        cities: [
            "Shillong"
        ]
    },
    {
        slug: "mizoram",
        name: "Mizoram",
        cities: [
            "Aizawl"
        ]
    },
    {
        slug: "nagaland",
        name: "Nagaland",
        cities: [
            "Kohima",
            "Dimapur"
        ]
    },
    {
        slug: "punjab",
        name: "Punjab",
        cities: [
            "Mohali",
            "Ludhiana",
            "Amritsar",
            "Jalandhar"
        ]
    },
    {
        slug: "sikkim",
        name: "Sikkim",
        cities: [
            "Gangtok"
        ]
    },
    {
        slug: "tripura",
        name: "Tripura",
        cities: [
            "Agartala"
        ]
    },
    {
        slug: "uttarakhand",
        name: "Uttarakhand",
        cities: [
            "Dehradun",
            "Haridwar"
        ]
    },
    {
        slug: "andaman-and-nicobar",
        name: "Andaman and Nicobar Islands",
        cities: [
            "Port Blair"
        ]
    },
    {
        slug: "dadra-nagar-haveli-daman-diu",
        name: "Dadra and Nagar Haveli and Daman and Diu",
        cities: [
            "Silvassa",
            "Daman"
        ]
    },
    {
        slug: "jammu-and-kashmir",
        name: "Jammu and Kashmir",
        cities: [
            "Srinagar",
            "Jammu"
        ]
    },
    {
        slug: "ladakh",
        name: "Ladakh",
        cities: [
            "Leh"
        ]
    },
    {
        slug: "lakshadweep",
        name: "Lakshadweep",
        cities: [
            "Kavaratti"
        ]
    },
    {
        slug: "puducherry",
        name: "Puducherry",
        cities: [
            "Puducherry"
        ]
    }
];
const INTERNATIONAL_COUNTRIES = [
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "Germany",
    "Netherlands",
    "France",
    "Ireland",
    "Singapore",
    "UAE",
    "Saudi Arabia",
    "Japan",
    "New Zealand",
    "Switzerland",
    "Sweden",
    "Norway",
    "Denmark",
    "Poland",
    "Portugal",
    "Spain",
    "Italy",
    "Worldwide"
];
const PRIMARY_JOB_KEYWORDS = [
    "Frontend Developer",
    "React Developer",
    "React.js Developer",
    "Next.js Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "Frontend Engineer",
    "UI Developer",
    "Web Developer",
    "Full Stack Developer",
    "Junior React Developer",
    "Senior React Developer",
    "Next.js Engineer"
];
const CITY_TO_STATE = {};
for (const st of INDIA_STATES){
    for (const c of st.cities){
        CITY_TO_STATE[c.toLowerCase()] = st.name;
    }
}
function parseLocation(raw) {
    const lower = (raw || "").toLowerCase();
    if (!lower || lower.includes("worldwide") || lower.includes("anywhere") || lower === "remote") {
        return {
            country: "Worldwide",
            state: "",
            city: "",
            isIndia: false,
            isWorldwideRemote: true
        };
    }
    // Check Indian cities first
    for (const [cityLower, stateName] of Object.entries(CITY_TO_STATE)){
        if (lower.includes(cityLower)) {
            const normalizedCity = cityLower === "bengaluru" ? "Bangalore" : cityLower === "gurgaon" ? "Gurugram" : cityLower.replace(/\b\w/g, (m)=>m.toUpperCase());
            return {
                country: "India",
                state: stateName,
                city: normalizedCity,
                isIndia: true,
                isWorldwideRemote: false
            };
        }
    }
    // Check Indian states
    for (const st of INDIA_STATES){
        if (lower.includes(st.name.toLowerCase())) {
            return {
                country: "India",
                state: st.name,
                city: "",
                isIndia: true,
                isWorldwideRemote: false
            };
        }
    }
    if (lower.includes("india") || lower.includes("apac")) {
        return {
            country: "India",
            state: "",
            city: "",
            isIndia: true,
            isWorldwideRemote: false
        };
    }
    const countryAliases = [
        [
            [
                "united states",
                "usa",
                "us only",
                "san francisco",
                "new york",
                "seattle",
                "austin",
                "boston",
                "california"
            ],
            "United States"
        ],
        [
            [
                "united kingdom",
                "uk",
                "london",
                "manchester"
            ],
            "United Kingdom"
        ],
        [
            [
                "canada",
                "toronto",
                "vancouver",
                "montreal"
            ],
            "Canada"
        ],
        [
            [
                "australia",
                "sydney",
                "melbourne"
            ],
            "Australia"
        ],
        [
            [
                "germany",
                "berlin",
                "munich",
                "hamburg",
                "frankfurt",
                "deutschland"
            ],
            "Germany"
        ],
        [
            [
                "netherlands",
                "amsterdam",
                "rotterdam"
            ],
            "Netherlands"
        ],
        [
            [
                "france",
                "paris",
                "lyon"
            ],
            "France"
        ],
        [
            [
                "ireland",
                "dublin"
            ],
            "Ireland"
        ],
        [
            [
                "singapore"
            ],
            "Singapore"
        ],
        [
            [
                "uae",
                "dubai",
                "abu dhabi",
                "united arab emirates"
            ],
            "UAE"
        ],
        [
            [
                "saudi arabia",
                "riyadh"
            ],
            "Saudi Arabia"
        ],
        [
            [
                "japan",
                "tokyo"
            ],
            "Japan"
        ],
        [
            [
                "new zealand",
                "auckland"
            ],
            "New Zealand"
        ],
        [
            [
                "switzerland",
                "zurich",
                "geneva"
            ],
            "Switzerland"
        ],
        [
            [
                "sweden",
                "stockholm"
            ],
            "Sweden"
        ],
        [
            [
                "norway",
                "oslo"
            ],
            "Norway"
        ],
        [
            [
                "denmark",
                "copenhagen"
            ],
            "Denmark"
        ],
        [
            [
                "poland",
                "warsaw",
                "krakow"
            ],
            "Poland"
        ],
        [
            [
                "portugal",
                "lisbon",
                "porto"
            ],
            "Portugal"
        ],
        [
            [
                "spain",
                "madrid",
                "barcelona"
            ],
            "Spain"
        ],
        [
            [
                "italy",
                "milan",
                "rome"
            ],
            "Italy"
        ]
    ];
    for (const [patterns, country] of countryAliases){
        if (patterns.some((p)=>lower.includes(p))) {
            return {
                country,
                state: "",
                city: raw.split(",")[0]?.trim() || "",
                isIndia: false,
                isWorldwideRemote: false
            };
        }
    }
    return {
        country: raw.includes(",") ? raw.split(",").pop()?.trim() || "Other" : raw.trim(),
        state: "",
        city: raw.includes(",") ? raw.split(",")[0]?.trim() || "" : "",
        isIndia: false,
        isWorldwideRemote: false
    };
}
}),"[project]/lib/utils.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "cn",
    ()=>cn,
    "formatRelativeDate",
    ()=>formatRelativeDate,
    "formatSalary",
    ()=>formatSalary,
    "slugify",
    ()=>slugify,
    "stripHtml",
    ()=>stripHtml
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-route] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
function formatRelativeDate(dateStr) {
    if (!dateStr) return "Recently";
    const date = new Date(dateStr);
    if (Number.isNaN(date.getTime())) return "Recently";
    const diffMs = Date.now() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays < 30) return `${diffDays}d ago`;
    return date.toLocaleDateString("en-IN", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });
}
function formatSalary(min, max, currency = "USD") {
    if (min == null && max == null) return null;
    const fmt = (n)=>{
        if (currency === "INR") {
            if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
            return `₹${n.toLocaleString("en-IN")}`;
        }
        const symbol = currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$";
        if (n >= 1000) return `${symbol}${Math.round(n / 1000)}k`;
        return `${symbol}${n.toLocaleString("en-US")}`;
    };
    if (min != null && max != null && min !== max) {
        return `${fmt(min)} – ${fmt(max)} ${currency}`;
    }
    return `${fmt(min ?? max)} ${currency}`;
}
function slugify(text) {
    return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function stripHtml(html) {
    return html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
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

//# sourceMappingURL=%5Broot-of-the-server%5D__1hi7d6e9bl6vw._.js.map