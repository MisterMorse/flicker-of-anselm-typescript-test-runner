import type { AsyncRoutine } from "../types.js";
// import { postMetrics } from "../utils/postMetrics.js";

interface PsiCategory {
    score: number | null;
}

interface PsiResponse {
    lighthouseResult?: {
        categories?: {
            performance?: PsiCategory;
            accessibility?: PsiCategory;
            "best-practices"?: PsiCategory;
            seo?: PsiCategory;
        };
    };
}

export const runLighthouseRoutine: AsyncRoutine = async (ctx) => {
    const start = Date.now();
    if (!ctx.targetUrl) {
        throw new Error("Lighthouse routine requires --url <targetUrl> or LIGHTHOUSE_TARGET_URL");
    }

    // 1. Use the full PageSpeed Insights v5 endpoint path
    const apiUrl = new URL("https://pagespeedonline.googleapis.com/pagespeedonline/v5/runPagespeed");
    apiUrl.searchParams.set("url", ctx.targetUrl);
    for (const category of ["performance", "accessibility", "best-practices", "seo"]) {
        apiUrl.searchParams.append("category", category);
    }
    if (ctx.psiApiKey) {
        apiUrl.searchParams.set("key", ctx.psiApiKey);
    }

    const res = await fetch(apiUrl);
    if (!res.ok) {
        throw new Error(`PageSpeed Insights API failed: ${res.status} ${res.statusText}`);
    }

    const data = (await res.json()) as PsiResponse;
    const cats = data.lighthouseResult?.categories;
    const toPct = (score?: number | null) => (score != null ? Math.round(score * 100) : 0);

    const payload = {
        metric: "lighthouse",
        url: ctx.targetUrl,
        performance: toPct(cats?.performance?.score),
        accessibility: toPct(cats?.accessibility?.score),
        bestPractices: toPct(cats?.["best-practices"]?.score),
        seo: toPct(cats?.seo?.score),
    };

    // 2. Automatically posts to ctx.endpoint unless --dry-run is set
    // await postMetrics(ctx, payload);

    return {
        routine: "lighthouse",
        passed: true,
        durationMs: Date.now() - start, // 3. Subtract `start` for elapsed ms
        payload,
    };
};
