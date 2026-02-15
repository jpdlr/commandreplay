#!/usr/bin/env node
import { resolve } from "node:path";
import { readCapture, writeCapture } from "./io";
import { recordCommand, replayCapture } from "./capture";

function usage() {
  console.log(`commandreplay\n\nUsage:\n  commandreplay record --cmd "npm test" [--out capture.json]\n  commandreplay replay --file capture.json`);
}

function parseOption(flag: string, args: string[]): string | null {
  const index = args.indexOf(flag);
  if (index === -1) return null;
  return args[index + 1] ?? null;
}

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  if (!command || command === "-h" || command === "--help") {
    usage();
    return;
  }

  if (command === "record") {
    const cmd = parseOption("--cmd", args);
    if (!cmd) throw new Error("--cmd is required.");
    const out = resolve(parseOption("--out", args) ?? "commandreplay.capture.json");
    const capture = await recordCommand(cmd);
    writeCapture(out, capture);
    console.log(`Capture saved to ${out}`);
    process.exit(capture.exitCode);
  }

  if (command === "replay") {
    const file = parseOption("--file", args);
    if (!file) throw new Error("--file is required.");
    const capture = readCapture(resolve(file));
    const code = await replayCapture(capture);
    process.exit(code);
  }

  throw new Error(`Unknown command: ${command}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
