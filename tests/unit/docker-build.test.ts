/**
 * The server's image build (A-284): it leaves the type check to CI, because on
 * the server that step needs more memory than there is, and it copies neither
 * the phone app nor the tests.
 */
import { readFileSync } from "node:fs";
import path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

const read = (file: string) => readFileSync(path.join(process.cwd(), file), "utf8");

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("the server's image build (A-284)", () => {
  it("asks for the type check to be left out, before the build runs", () => {
    const dockerfile = read("docker/Dockerfile");
    const asks = dockerfile.indexOf("ENV KAMPUS_SKIP_TYPECHECK=1");
    const builds = dockerfile.indexOf("npm run build");
    expect(asks).toBeGreaterThan(-1);
    expect(asks).toBeLessThan(builds);
  });

  it("leaves the check on everywhere else", async () => {
    vi.stubEnv("KAMPUS_SKIP_TYPECHECK", "");
    const desk = (await import("../../next.config")).default;
    expect(desk.typescript?.ignoreBuildErrors).toBe(false);

    vi.resetModules();
    vi.stubEnv("KAMPUS_SKIP_TYPECHECK", "1");
    const server = (await import("../../next.config")).default;
    expect(server.typescript?.ignoreBuildErrors).toBe(true);
  });

  it("still has CI check the types and build with the check on", () => {
    const ci = read(".github/workflows/ci.yml");
    expect(ci).toContain("npm run typecheck");
    expect(ci).toContain("npm run build");
    expect(ci).not.toContain("KAMPUS_SKIP_TYPECHECK");
  });

  it("copies neither the phone app nor the tests into the image", () => {
    const left = read(".dockerignore").split("\n");
    expect(left).toContain("mobile");
    expect(left).toContain("tests");
  });
});
