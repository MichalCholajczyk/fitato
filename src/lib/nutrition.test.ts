import { describe, expect, it } from "vitest";
import { ageOn, calcTargets, macrosFor, sumEntries } from "./nutrition";

describe("ageOn", () => {
  it("liczy pełne lata przed i po urodzinach", () => {
    expect(ageOn("1996-06-15", "2026-06-14")).toBe(29);
    expect(ageOn("1996-06-15", "2026-06-15")).toBe(30);
  });
});

describe("calcTargets", () => {
  it("mężczyzna 30 lat, 180 cm, 80 kg, umiarkowana aktywność, utrzymanie", () => {
    // BMR = 800 + 1125 - 150 + 5 = 1780; × 1,55 = 2759 → 2760
    const t = calcTargets(
      { sex: "male", birthDate: "1996-01-01", heightCm: 180, weightKg: 80, activityLevel: 3, goal: "maintain" },
      "2026-12-05",
    );
    expect(t).toEqual({ kcal: 2760, protein: 173, fat: 92, carbs: 311 });
  });

  it("nie schodzi poniżej 1200 kcal", () => {
    // BMR = 600 + 1031,25 - 125 - 161 = 1345,25; × 1,2 - 500 ≈ 1114 → 1200
    const t = calcTargets(
      { sex: "female", birthDate: "2001-01-01", heightCm: 165, weightKg: 60, activityLevel: 1, goal: "lose" },
      "2026-12-05",
    );
    expect(t.kcal).toBe(1200);
  });

  it("przytycie dodaje 300 kcal względem utrzymania", () => {
    const body = { sex: "female", birthDate: "1990-05-05", heightCm: 170, weightKg: 65, activityLevel: 2 } as const;
    const keep = calcTargets({ ...body, goal: "maintain" }, "2026-12-05");
    const gain = calcTargets({ ...body, goal: "gain" }, "2026-12-05");
    expect(gain.kcal - keep.kcal).toBe(300);
  });
});

describe("macrosFor", () => {
  it("dzieli kalorie 25/30/45", () => {
    expect(macrosFor(2000)).toEqual({ protein: 125, fat: 67, carbs: 225 });
  });
});

describe("sumEntries", () => {
  it("sumuje kalorie i makroskładniki", () => {
    const t = sumEntries([
      { kcal: 420, protein_g: 12.5, fat_g: 8.1, carbs_g: 70 },
      { kcal: 180, protein_g: 0.4, fat_g: 0.2, carbs_g: 45.6 },
    ]);
    expect(t.kcal).toBe(600);
    expect(t.protein).toBeCloseTo(12.9);
    expect(t.fat).toBeCloseTo(8.3);
    expect(t.carbs).toBeCloseTo(115.6);
  });

  it("pusty dzień to zera", () => {
    expect(sumEntries([])).toEqual({ kcal: 0, protein: 0, fat: 0, carbs: 0 });
  });
});
