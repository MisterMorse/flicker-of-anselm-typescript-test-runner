import { defineConfig } from "tsup";

// I was originally supporting modules from CommonJS, but then I realized
// my targeted version wasn't using them anymore and removed them.
export default defineConfig({
    entry: ["src/index.ts", "src/cli.ts"],
    format: ["esm"],
    dts: true,
    sourcemap: true,
    clean: true,
    shims: true,
    target: "node20",
});
