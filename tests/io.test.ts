import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { afterEach, describe, expect, it } from "vitest";
import { readCapture, writeCapture } from "../src/io";

const dirs: string[] = [];
afterEach(() => {
  for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true });
});

describe("capture io", () => {
  it("writes and reads captures", () => {
    const dir = mkdtempSync(join(tmpdir(), "commandreplay-"));
    dirs.push(dir);
    const file = join(dir, "cap.json");
    writeCapture(file, {
      schemaVersion: 1,
      command: "echo hi",
      cwd: "/tmp",
      env: { PATH: "x" },
      startedAt: "2026-01-01",
      endedAt: "2026-01-01",
      exitCode: 0,
      stdout: "hi",
      stderr: ""
    });

    const loaded = readCapture(file);
    expect(loaded.command).toBe("echo hi");
  });
});
