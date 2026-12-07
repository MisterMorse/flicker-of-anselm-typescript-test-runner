export interface RoutineContext {
    cwd: string;
    targetUrl: string;
    dryRun: boolean;
    endpoint?: string | undefined;
    token?: string | undefined;
    psiApiKey?: string | undefined;
}

export interface RoutineResult {
    routine: string;
    passed: boolean;
    durationMs: number;
    payload: Record<string, unknown>;
}

export type AsyncRoutine = (ctx: RoutineContext) => Promise<RoutineResult>;
