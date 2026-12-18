// Builds dist/oracle-fusion-sql-<version>.mcpb, the Claude Desktop extension, from the skill's scripts.
// Uses Anthropic's MCPB packer: npx @anthropic-ai/mcpb (downloaded on first run).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const manifest = JSON.parse(fs.readFileSync(path.join(root, "extension/manifest.json"), "utf8"));
manifest.version = pkg.version;

const build = path.join(root, "build/extension");
fs.rmSync(build, { recursive: true, force: true });
fs.mkdirSync(path.join(build, "server/lib"), { recursive: true });
const scripts = path.join(root, "skills/oracle-fusion-sql/scripts");
fs.copyFileSync(path.join(scripts, "mcp-server.mjs"), path.join(build, "server/mcp-server.mjs"));
fs.copyFileSync(path.join(scripts, "lib/fusion.mjs"), path.join(build, "server/lib/fusion.mjs"));
fs.writeFileSync(path.join(build, "manifest.json"), JSON.stringify(manifest, null, 2));
fs.writeFileSync(path.join(build, "package.json"), JSON.stringify({ name: manifest.name, version: pkg.version, private: true, type: "module" }, null, 2));

fs.mkdirSync(path.join(root, "dist"), { recursive: true });
const out = path.join(root, "dist", `oracle-fusion-sql-${pkg.version}.mcpb`);
const npx = process.platform === "win32" ? "npx.cmd" : "npx";
execFileSync(npx, ["-y", "@anthropic-ai/mcpb@2.1.2", "validate", path.join(build, "manifest.json")], { stdio: "inherit", shell: process.platform === "win32" });
execFileSync(npx, ["-y", "@anthropic-ai/mcpb@2.1.2", "pack", build, out], { stdio: "inherit", shell: process.platform === "win32" });
console.log("\nBuilt " + path.relative(root, out));
