import { describe, expect, it } from "vitest";
import { isLocked, isValidPinFormat, registerFailure } from "@/lib/pin-rules";

describe("admin PIN rules", () => {
  const now = new Date("2026-01-01T12:00:00Z");
  it("locks for 15 minutes after the 5th wrong PIN", () => {
    let a = 0;
    let lock: string | null = null;
    for (let i = 0; i < 5; i++) ({ attempts: a, lockedUntil: lock } = registerFailure(a, now));
    expect(lock).toBe("2026-01-01T12:15:00.000Z");
    expect(isLocked(lock, new Date("2026-01-01T12:14:59Z"))).toBe(true);
    expect(isLocked(lock, new Date("2026-01-01T12:15:01Z"))).toBe(false);
  });
  it("does not lock after 4 wrong PINs", () => {
    expect(registerFailure(3, now).lockedUntil).toBeNull();
  });
  it("accepts only 4 to 6 digits", () => {
    expect(isValidPinFormat("123")).toBe(false);
    expect(isValidPinFormat("1234")).toBe(true);
    expect(isValidPinFormat("123456")).toBe(true);
    expect(isValidPinFormat("1234567")).toBe(false);
  });
});
