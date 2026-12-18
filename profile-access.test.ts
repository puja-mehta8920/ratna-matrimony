import { describe, expect, it } from "vitest";

import { canOpenProfile, FREE_PROFILE_LIMIT, remainingFreeViews } from "@/lib/profile-access";

describe("free profile viewing", () => {
  it("allows exactly two unique profiles for a free member", () => {
    expect(FREE_PROFILE_LIMIT).toBe(2);
    expect(canOpenProfile("Free", [], "somya-singhal")).toBe(true);
    expect(canOpenProfile("Free", ["somya-singhal"], "ananya-rao")).toBe(true);
    expect(canOpenProfile("Free", ["somya-singhal", "ananya-rao"], "meera-kapoor")).toBe(false);
  });

  it("does not count repeat visits to an already opened profile", () => {
    expect(canOpenProfile("Free", ["somya-singhal", "ananya-rao"], "somya-singhal")).toBe(true);
    expect(remainingFreeViews("Free", ["somya-singhal", "ananya-rao"])).toBe(0);
  });

  it("allows additional profiles for premium members", () => {
    expect(canOpenProfile("Diamond Plus", ["somya-singhal", "ananya-rao"], "meera-kapoor")).toBe(true);
    expect(remainingFreeViews("Diamond Plus", ["somya-singhal", "ananya-rao"])).toBeNull();
  });
});
