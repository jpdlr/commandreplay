export type CommandCapture = {
  schemaVersion: 1;
  command: string;
  cwd: string;
  env: Record<string, string>;
  startedAt: string;
  endedAt: string;
  exitCode: number;
  stdout: string;
  stderr: string;
};
