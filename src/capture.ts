import { spawn } from "node:child_process";
import type { CommandCapture } from "./types";

const ENV_WHITELIST = ["PATH", "HOME", "SHELL", "LANG", "TERM"];

export async function recordCommand(command: string, cwd = process.cwd()): Promise<CommandCapture> {
  const startedAt = new Date().toISOString();
  const env: Record<string, string> = {};
  for (const key of ENV_WHITELIST) {
    const value = process.env[key];
    if (value) env[key] = value;
  }

  let stdout = "";
  let stderr = "";
  const exitCode = await new Promise<number>((resolve) => {
    const child = spawn(command, { cwd, shell: true });
    child.stdout.on("data", (chunk) => {
      stdout += String(chunk);
      process.stdout.write(chunk);
    });
    child.stderr.on("data", (chunk) => {
      stderr += String(chunk);
      process.stderr.write(chunk);
    });
    child.on("close", (code) => resolve(code ?? 1));
  });

  return {
    schemaVersion: 1,
    command,
    cwd,
    env,
    startedAt,
    endedAt: new Date().toISOString(),
    exitCode,
    stdout,
    stderr
  };
}

export async function replayCapture(capture: CommandCapture): Promise<number> {
  return await new Promise<number>((resolve) => {
    const child = spawn(capture.command, {
      cwd: capture.cwd,
      shell: true,
      env: { ...process.env, ...capture.env },
      stdio: "inherit"
    });

    child.on("close", (code) => resolve(code ?? 1));
  });
}
