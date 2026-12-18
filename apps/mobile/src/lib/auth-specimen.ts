import { sundayOf, weekLabel } from "./daystitch";

export interface AuthSpecimenDay {
  weekday: string;
  day: number;
}

/** Calendar header, week strip, and day cell values for the sign-in specimen. */
export interface AuthSpecimenDates {
  year: number;
  monthName: string;
  monthNumber: string;
  topMeta: string;
  prevWeek: string;
  curWeek: string;
  nextWeek: string;
  today: AuthSpecimenDay;
  trailingDays: AuthSpecimenDay[];
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  next.setDate(next.getDate() + days);
  return next;
}

function buildSpecimenDay(date: Date): AuthSpecimenDay {
  return {
    weekday: date.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase(),
    day: date.getDate(),
  };
}

/** Build formatted calendar metadata and trailing days for the auth specimen. */
export function buildAuthSpecimenDates(now: Date = new Date()): AuthSpecimenDates {
  const base = addDays(now, 0);
  const year = base.getFullYear();
  const monthName = base.toLocaleDateString("en-US", { month: "long" });
  const monthShort = base.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
  const monthNumber = String(base.getMonth() + 1);

  const curSun = sundayOf(base);
  const prevSun = addDays(curSun, -7);
  const nextSun = addDays(curSun, 7);

  return {
    year,
    monthName,
    monthNumber,
    topMeta: `${monthShort} ${year}`,
    prevWeek: weekLabel(prevSun).toUpperCase(),
    curWeek: weekLabel(curSun).toUpperCase(),
    nextWeek: weekLabel(nextSun).toUpperCase(),
    today: buildSpecimenDay(base),
    trailingDays: [buildSpecimenDay(addDays(base, 1)), buildSpecimenDay(addDays(base, 2))],
  };
}
