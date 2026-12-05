import { describe, expect, it } from "vitest";
import { parseBody, parseDecimal, parseEntry, parseTargets, yearsText, type BodyFields, type EntryFields } from "./forms";

const entry: EntryFields = { name: " Pierogi ruskie ", portion: "", kcal: "419,6", protein: "13,46", carbs: "60", fat: "" };
const body: BodyFields = {
  sex: "female",
  birthDate: "2004-03-10",
  height: "168",
  weight: "62,5",
  activityLevel: 2,
  goal: "maintain",
};

describe("forms", () => {
  it("parseDecimal przyjmuje przecinek i spacje", () => {
    expect(parseDecimal("12,5")).toBe(12.5);
    expect(parseDecimal(" 1 240 ")).toBe(1240);
    expect(parseDecimal("")).toBeNaN();
    expect(parseDecimal("abc")).toBeNaN();
  });

  it("parseEntry zaokrągla i traktuje puste makro jako 0", () => {
    expect(parseEntry(entry)).toEqual({
      ok: true,
      value: { name: "Pierogi ruskie", portion: null, kcal: 420, protein_g: 13.5, carbs_g: 60, fat_g: 0 },
    });
  });

  it("parseEntry odrzuca brak nazwy i liczby spoza zakresu", () => {
    expect(parseEntry({ ...entry, name: "  " }).ok).toBe(false);
    expect(parseEntry({ ...entry, kcal: "" }).ok).toBe(false);
    expect(parseEntry({ ...entry, kcal: "6000" }).ok).toBe(false);
    expect(parseEntry({ ...entry, fat: "-1" })).toEqual({ ok: false, error: "Tłuszcz: wpisz liczbę od 0 do 500 g." });
  });

  it("parseBody zwraca dane do wzoru albo pierwszy błąd", () => {
    expect(parseBody(body, "2026-12-05")).toEqual({
      ok: true,
      value: { sex: "female", birthDate: "2004-03-10", heightCm: 168, weightKg: 62.5, activityLevel: 2, goal: "maintain" },
    });
    expect(parseBody({ ...body, sex: "" }, "2026-12-05").ok).toBe(false);
    expect(parseBody({ ...body, birthDate: "2027-01-01" }, "2026-12-05").ok).toBe(false);
    expect(parseBody({ ...body, height: "99" }, "2026-12-05").ok).toBe(false);
  });

  it("parseTargets pilnuje zakresów z bazy", () => {
    expect(parseTargets({ kcal: "1924", protein: "112", carbs: "239", fat: "58" })).toEqual({
      ok: true,
      value: { kcal: 1924, protein: 112, carbs: 239, fat: 58 },
    });
    expect(parseTargets({ kcal: "500", protein: "112", carbs: "239", fat: "58" }).ok).toBe(false);
  });

  it("yearsText odmienia lata po polsku", () => {
    expect(yearsText(1)).toBe("1 rok");
    expect(yearsText(22)).toBe("22 lata");
    expect(yearsText(25)).toBe("25 lat");
    expect(yearsText(12)).toBe("12 lat");
  });
});
