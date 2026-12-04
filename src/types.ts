export interface RoutineContext {
    cwd: string;
    endpoint?: string | undefined;
    token?: string | undefined;
    dryRun: boolean;
    targetUrl?: string | undefined;
    psiApiKey?: string | undefined;
}

export interface RoutineResult {
    routine: string;
    passed: boolean;
    durationMs: number;
    payload: Record<string, unknown>;
}

export type AsyncRoutine = (ctx: RoutineContext) => Promise<RoutineResult>;
