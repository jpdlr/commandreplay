import { readFileSync, writeFileSync } from "node:fs";
import type { CommandCapture } from "./types";

export function writeCapture(file: string, capture: CommandCapture): void {
  writeFileSync(file, JSON.stringify(capture, null, 2), "utf8");
}

export function readCapture(file: string): CommandCapture {
  const parsed = JSON.parse(readFileSync(file, "utf8")) as CommandCapture;
  if (parsed.schemaVersion !== 1) {
    throw new Error("Unsupported capture schema version.");
  }
  return parsed;
}
