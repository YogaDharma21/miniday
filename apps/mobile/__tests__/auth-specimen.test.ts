import { buildAuthSpecimenDates } from "@/lib/auth-specimen";

describe("buildAuthSpecimenDates", () => {
  it("formats calendar metadata and trailing days for Dec 18, 2026", () => {
    const result = buildAuthSpecimenDates(new Date(2026, 11, 18));

    expect(result).toEqual({
      year: 2026,
      monthName: "December",
      monthNumber: "12",
      topMeta: "DEC 2026",
      prevWeek: "6-12 DEC",
      curWeek: "13-19 DEC",
      nextWeek: "20-26 DEC",
      today: { weekday: "FRI", day: 18 },
      trailingDays: [
        { weekday: "SAT", day: 19 },
        { weekday: "SUN", day: 20 },
      ],
    });
  });

  it("handles month boundaries such as Oct 1, 2026", () => {
    const result = buildAuthSpecimenDates(new Date(2026, 9, 1));

    expect(result).toEqual({
      year: 2026,
      monthName: "October",
      monthNumber: "10",
      topMeta: "OCT 2026",
      prevWeek: "20-26 SEP",
      curWeek: "27 SEP - 3 OCT",
      nextWeek: "4-10 OCT",
      today: { weekday: "THU", day: 1 },
      trailingDays: [
        { weekday: "FRI", day: 2 },
        { weekday: "SAT", day: 3 },
      ],
    });
  });
});
