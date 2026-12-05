import { describe, expect, it } from "vitest";
import { AiError, parseEstimate } from "./ai";

const valid = {
  is_food: true,
  name: "  Kurczak z ryżem  ",
  portion: "ok. 450 g",
  kcal: 619.6,
  protein_g: 42.04,
  fat_g: 18,
  carbs_g: 70.26,
  confidence: "medium",
  comment: "Przyjąłem 150 g kurczaka.",
};

describe("parseEstimate", () => {
  it("przyjmuje poprawny wynik i zaokrągla liczby", () => {
    expect(parseEstimate(valid)).toEqual({
      name: "Kurczak z ryżem",
      portion: "ok. 450 g",
      kcal: 620,
      protein_g: 42,
      fat_g: 18,
      carbs_g: 70.3,
      confidence: "medium",
      comment: "Przyjąłem 150 g kurczaka.",
    });
  });

  it("zwraca null, gdy to nie jedzenie", () => {
    expect(parseEstimate({ ...valid, is_food: false })).toBeNull();
  });

  it("odrzuca ujemne, brakujące i absurdalne wartości", () => {
    expect(() => parseEstimate({ ...valid, kcal: -5 })).toThrow(AiError);
    expect(() => parseEstimate({ ...valid, protein_g: undefined })).toThrow(AiError);
    expect(() => parseEstimate({ ...valid, kcal: 99999 })).toThrow(AiError);
    expect(() => parseEstimate({ ...valid, name: "" })).toThrow(AiError);
    expect(() => parseEstimate("nie json")).toThrow(AiError);
  });

  it("nieznana pewność to „low”", () => {
    expect(parseEstimate({ ...valid, confidence: "very" })?.confidence).toBe("low");
  });
});
