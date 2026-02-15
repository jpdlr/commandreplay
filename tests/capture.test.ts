import { describe, expect, it } from "vitest";
import { recordCommand } from "../src/capture";

describe("recordCommand", () => {
  it("records command output", async () => {
    const capture = await recordCommand("echo hello");
    expect(capture.exitCode).toBe(0);
    expect(capture.stdout.toLowerCase()).toContain("hello");
  });
});
