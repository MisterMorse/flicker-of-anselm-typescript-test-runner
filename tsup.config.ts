import { defineConfig } from "tsup";


// Narrow to ESM only because my target is greater than 20 and every distribution supports that file and it cuts my file size in half 
export default defineConfig({
    entry: ["src/index.ts", "src/cli.ts"],
    format: ["esm"],       // Simplifies output to pure ESM (matches "type": "module")
    dts: true,             // Generates index.d.ts for library consumers
    sourcemap: true,       // Maps runtime stack traces back to your original .ts lines
    clean: true,           // Clears stale files from dist/ before every build
    shims: true,           // Polyfills __dirname / import.meta if needed
    target: "node20",
});
