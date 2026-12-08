export interface RoutineContext {
    cwd: string;
    targetUrl?: string | undefined;
    dryRun: boolean;
    metricsApiUrl?: string | undefined;
    metricsApiKey?: string | undefined;
    psiApiKey?: string | undefined;
}

export interface RoutineResult {
    routine: string;
    passed: boolean;
    durationMs: number;
    payload: Record<string, unknown>;
}

export type AsyncRoutine = (ctx: RoutineContext) => Promise<RoutineResult>;
