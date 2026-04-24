import { describe, expect, it } from "vitest";
import {
  TOUR_PROGRESS_TTL_MS,
  clearTourProgress,
  isTourProgressFresh,
  loadTourProgress,
  saveTourProgress,
  tourProgressKey,
} from "@/lib/tourSession";

describe("tour session storage", () => {
  it("saves and loads progress snapshot", () => {
    const token = "token-save-load";
    clearTourProgress(token);

    saveTourProgress(token, {
      submissionId: "sub-1",
      locale: "ko",
      step: 3,
      answers: { q1: "c1" },
    });

    const loaded = loadTourProgress(token);
    expect(loaded).not.toBeNull();
    expect(loaded?.submissionId).toBe("sub-1");
    expect(loaded?.locale).toBe("ko");
    expect(loaded?.step).toBe(3);
    expect(loaded?.answers).toEqual({ q1: "c1" });
  });

  it("drops malformed snapshot payload", () => {
    const token = "token-malformed";
    const key = tourProgressKey(token);
    localStorage.setItem(key, JSON.stringify({ foo: "bar" }));

    expect(loadTourProgress(token)).toBeNull();
    expect(localStorage.getItem(key)).toBeNull();
  });

  it("marks stale snapshots as expired", () => {
    const now = Date.now();
    const fresh = isTourProgressFresh(
      {
        submissionId: "sub-1",
        locale: "ko",
        step: 1,
        answers: {},
        updatedAt: now - TOUR_PROGRESS_TTL_MS + 1,
      },
      now,
    );
    const stale = isTourProgressFresh(
      {
        submissionId: "sub-1",
        locale: "ko",
        step: 1,
        answers: {},
        updatedAt: now - TOUR_PROGRESS_TTL_MS - 1,
      },
      now,
    );

    expect(fresh).toBe(true);
    expect(stale).toBe(false);
  });
});
