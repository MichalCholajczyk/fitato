import { describe, expect, it } from "vitest";
import { addDays, dayLabel, isISODate, toISODate, weekDays } from "./dates";

describe("dates", () => {
  it("toISODate używa czasu lokalnego, nie UTC", () => {
    expect(toISODate(new Date(2026, 11, 5, 23, 59))).toBe("2026-12-05");
    expect(toISODate(new Date(2026, 11, 6, 0, 1))).toBe("2026-12-06");
  });

  it("addDays przechodzi przez granice miesięcy i lat", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
    expect(addDays("2026-03-29", 1)).toBe("2026-03-30"); // zmiana czasu na letni
  });

  it("isISODate odrzuca złe daty", () => {
    expect(isISODate("2026-12-05")).toBe(true);
    expect(isISODate("2026-02-30")).toBe(false);
    expect(isISODate("5.12.2026")).toBe(false);
    expect(isISODate(null)).toBe(false);
  });

  it("dayLabel nazywa dziś, wczoraj i jutro", () => {
    expect(dayLabel("2026-12-05", "2026-12-05")).toBe("Dzisiaj");
    expect(dayLabel("2026-12-04", "2026-12-05")).toBe("Wczoraj");
    expect(dayLabel("2026-12-06", "2026-12-05")).toBe("Jutro");
    expect(dayLabel("2026-12-01", "2026-12-05")).toBe("1 grudnia");
  });

  it("weekDays zaczyna tydzień w poniedziałek", () => {
    const week = weekDays("2026-12-05"); // sobota
    expect(week[0]).toBe("2026-11-30");
    expect(week[6]).toBe("2026-12-06");
    expect(weekDays("2026-12-06")[0]).toBe("2026-11-30"); // niedziela należy do tego samego tygodnia
    expect(weekDays("2026-11-30")[0]).toBe("2026-11-30");
  });
});
