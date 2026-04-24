export const TOUR_PROGRESS_TTL_MS = 24 * 60 * 60 * 1000;

const TOUR_PROGRESS_KEY_PREFIX = "bongeunsa.tour.progress";

export interface TourProgressSnapshot {
  submissionId: string;
  locale: string;
  step: number;
  answers: Record<string, string>;
  updatedAt: number;
}

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isStringMap(value: unknown): value is Record<string, string> {
  if (!isRecord(value)) return false;
  return Object.values(value).every((entry) => typeof entry === "string");
}

function isTourProgressSnapshot(value: unknown): value is TourProgressSnapshot {
  if (!isRecord(value)) return false;
  return (
    typeof value.submissionId === "string" &&
    typeof value.locale === "string" &&
    typeof value.step === "number" &&
    Number.isFinite(value.step) &&
    typeof value.updatedAt === "number" &&
    Number.isFinite(value.updatedAt) &&
    isStringMap(value.answers)
  );
}

export function tourProgressKey(token: string) {
  return `${TOUR_PROGRESS_KEY_PREFIX}.${token}`;
}

export function isTourProgressFresh(snapshot: TourProgressSnapshot, now = Date.now()) {
  return now - snapshot.updatedAt <= TOUR_PROGRESS_TTL_MS;
}

export function loadTourProgress(token: string): TourProgressSnapshot | null {
  if (!canUseStorage()) return null;

  const key = tourProgressKey(token);
  const raw = window.localStorage.getItem(key);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw);
    if (!isTourProgressSnapshot(parsed)) {
      window.localStorage.removeItem(key);
      return null;
    }
    if (!isTourProgressFresh(parsed)) {
      window.localStorage.removeItem(key);
      return null;
    }
    return parsed;
  } catch {
    window.localStorage.removeItem(key);
    return null;
  }
}

export function saveTourProgress(
  token: string,
  value: Omit<TourProgressSnapshot, "updatedAt"> & { updatedAt?: number },
) {
  if (!canUseStorage()) return;
  const key = tourProgressKey(token);
  const payload: TourProgressSnapshot = {
    ...value,
    step: Math.max(0, Math.floor(value.step)),
    updatedAt: value.updatedAt ?? Date.now(),
  };
  window.localStorage.setItem(key, JSON.stringify(payload));
}

export function clearTourProgress(token: string) {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(tourProgressKey(token));
}
