import { afterEach, describe, expect, it, vi } from "vitest";

import { SYNC_LIMIT_MS, within } from "@/lib/video/call-engine";

/*
 * The lesson room asks the server again only after its last request answered
 * (A-275). A request that hangs would stop the room's talk with the server for
 * good, and after twenty seconds of silence the others lose the person, so
 * every request is given up after a few seconds.
 */

afterEach(() => vi.useRealTimers());

describe("a request with a time limit", () => {
  it("gives back the answer that came in time, and leaves no timer behind", async () => {
    vi.useFakeTimers();
    const answer = within(1000, async () => "here");
    await expect(answer).resolves.toBe("here");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("passes on a refusal that came in time", async () => {
    vi.useFakeTimers();
    const answer = within(1000, async () => {
      throw new Error("503");
    });
    await expect(answer).rejects.toThrow("503");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("gives up a request that never answers, and tells it to stop", async () => {
    vi.useFakeTimers();
    let stopped = false;
    const answer = within(1000, (signal) => {
      signal.addEventListener("abort", () => (stopped = true));
      // Like a connection that went dead: no answer and no error, also after being told to stop.
      return new Promise<string>(() => undefined);
    });
    const outcome = expect(answer).rejects.toThrow("timeout");
    await vi.advanceTimersByTimeAsync(999);
    expect(stopped).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    await outcome;
    expect(stopped).toBe(true);
  });

  it("leaves room for a second try before the server counts the person as gone", async () => {
    const { PEER_TIMEOUT_MS } = await import("@/server/services/video/video.service");
    expect(SYNC_LIMIT_MS * 2).toBeLessThan(PEER_TIMEOUT_MS);
  });
});
