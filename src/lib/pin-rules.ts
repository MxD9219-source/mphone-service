export const MAX_ATTEMPTS = 5;
export const LOCK_MINUTES = 15;
export const SESSION_MINUTES = 30;

export function isValidPinFormat(pin: string) {
  return /^\d{4,6}$/.test(pin);
}

export function isLocked(lockedUntil: string | null, now: Date) {
  return !!lockedUntil && new Date(lockedUntil).getTime() > now.getTime();
}

/** After a wrong PIN: the 5th failure locks for 15 minutes and resets the counter. */
export function registerFailure(attempts: number, now: Date): { attempts: number; lockedUntil: string | null } {
  const next = attempts + 1;
  if (next >= MAX_ATTEMPTS) {
    return { attempts: 0, lockedUntil: new Date(now.getTime() + LOCK_MINUTES * 60_000).toISOString() };
  }
  return { attempts: next, lockedUntil: null };
}
