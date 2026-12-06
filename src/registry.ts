import type { AsyncRoutine } from "./types.js";
import { runLighthouseRoutine } from "./routines/lighthouse.js";

export const routines = {
    lighthouse: runLighthouseRoutine
} satisfies Record<string, AsyncRoutine>;

export type RoutineName = keyof typeof routines;
