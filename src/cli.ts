#!/usr/bin/env node
import { createInterface } from "node:readline/promises";
import { parseArgs } from "node:util";

import { routines, type RoutineName } from "./registry.js";

process.loadEnvFile();

async function promptForRoutine(available: RoutineName[]): Promise<RoutineName> {
    // Fail fast in non-interactive environments (like GitHub Actions).
    if (!process.stdin.isTTY) {
        console.error(
            `Missing <routine> in non-interactive shell.\nAvailable routines: ${ available.join(", ") }`
        );
        process.exit(1);
    }

    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    console.log("\nAvailable routines:");
    available.forEach((name, index) => {
        console.log(`  ${ index + 1 } ${ name }`);
    });

    try {
        const answer = await rl.question("\nSelect a routine by number or name: ");
        const trimmed = answer.trim();

        // Match by number (e.g., "1")
        const index = Number.parseInt(trimmed, 10) - 1;
        if (!Number.isNaN(index) && available[index]) {
            return available[index];
        }

        // Match by exact routine name (e.g., "lighthouse")
        if (trimmed in routines) {
            return trimmed as RoutineName;
        }

        console.error(`Invalid selection: "${ trimmed }"`);
        process.exit(1);
    } finally {
        rl.close();
    }
}

async function main() {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: {
            cwd: { type: "string" },
            "dry-run": { type: "boolean", default: false },
            metricsApiUrl: { type: "string", short: "u" },
            metricsApiKey: { type: "string", short: "k" },
            targetUrl: { type: "string", short: "t" },
            psiApiKey: { type: "string", short: "p" },
        },
    });

    const available = Object.keys(routines) as RoutineName[];
    let routineName = positionals[0] as RoutineName | undefined;

    if (!routineName) {
        routineName = await promptForRoutine(available);
    } else if (!(routineName in routines)) {
        console.error(
            `Unknown routine "${ routineName }".\nAvailable routines: ${ available.join(", ") }`
        );
        process.exit(1);
    }

    const result = await routines[routineName]({
        cwd: values.cwd ?? process.cwd(),
        dryRun: values["dry-run"] ?? false,
        metricsApiUrl: process.env.METRICS_API_URL,
        metricsApiKey: process.env.METRICS_API_KEY,
        targetUrl: values.targetUrl,
        psiApiKey: process.env.PSI_API_KEY,
    });

    console.log("===Values============");
    console.log(JSON.stringify(values, null, 2));
    console.log("===Values============");
    console.log("===Positionals============");
    console.log(JSON.stringify(positionals, null, 2));
    console.log("===Positionals============");

    if (values["dry-run"]) {
        console.log(JSON.stringify(result, null, 2));
    }

    process.exit(result.passed ? 0 : 1);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
