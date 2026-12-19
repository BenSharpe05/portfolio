/**
 * Invented data for the attendance app demo. No real students, teacher or school.
 *
 * The register: one lesson starting at 9:00. Each student scans the QR code
 * `scan` minutes after the start (negative = before the bell); `null` never scans.
 * The app marks a scan more than LATE_AFTER minutes in as late.
 *
 * The prediction: each student's record so far this year (1 = in class, present
 * or late; 0 = absent), one entry per school day. The original app fitted a
 * logarithmic curve to the student's running attendance rate and read it off at
 * the last day of the year; `predict` below does the same.
 */

export const LESSON = { name: 'English, 12A', start: '9:00' } as const;
export const LATE_AFTER = 5;
/** Days in the school year, and how many have happened so far. */
export const YEAR_DAYS = 180;
export const TARGET = 85;

export interface Student {
  name: string;
  /** Minutes after the start of the lesson; null = never scanned. */
  scan: number | null;
  /** Days missed so far, as day numbers (1-based) out of `days`. */
  missed: number[];
}

/** School days so far this year. */
export const DAYS_SO_FAR = 60;

export const STUDENTS: Student[] = [
  { name: 'Amira K.', scan: -2, missed: [31] },
  { name: 'Jonas W.', scan: -1, missed: [] },
  { name: 'Lena M.', scan: 0, missed: [12, 13] },
  { name: 'Theo B.', scan: 1, missed: [44] },
  { name: 'Priya S.', scan: 3, missed: [8] },
  { name: 'Felix R.', scan: 7, missed: [19, 27, 40, 41] },
  { name: 'Sofia L.', scan: 12, missed: [22, 35, 36, 47, 52, 55, 56, 59] },
  { name: 'Noah D.', scan: null, missed: [5, 14, 21, 29, 33, 38, 45, 50, 53, 57] },
];

export type Status = 'Present' | 'Late' | 'Absent';
export const statusOf = (s: Student): Status =>
  s.scan === null ? 'Absent' : s.scan > LATE_AFTER ? 'Late' : 'Present';

/** "9:07" for a scan 7 minutes after a 9:00 start. */
export const clock = (min: number) => {
  const t = 9 * 60 + min;
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};

/** The running attendance rate after each day so far (0 to 1), counting today from `scan`. */
export function runningRate(s: Student): number[] {
  const out: number[] = [];
  let present = 0;
  for (let d = 1; d <= DAYS_SO_FAR; d++) {
    const here = d === DAYS_SO_FAR ? s.scan !== null : !s.missed.includes(d);
    present += here ? 1 : 0;
    out.push(present / d);
  }
  return out;
}

/** Least-squares fit of rate = a + b·ln(day), as in the original app. */
export function fit(rates: number[]): { a: number; b: number } {
  const n = rates.length;
  const xs = rates.map((_, i) => Math.log(i + 1));
  const mx = xs.reduce((p, x) => p + x, 0) / n;
  const my = rates.reduce((p, y) => p + y, 0) / n;
  let sxy = 0;
  let sxx = 0;
  xs.forEach((x, i) => {
    sxy += (x - mx) * (rates[i]! - my);
    sxx += (x - mx) ** 2;
  });
  const b = sxx === 0 ? 0 : sxy / sxx;
  return { a: my - b * mx, b };
}

/** Predicted attendance (%) on the last day of the year. */
export function predict(s: Student): number {
  const { a, b } = fit(runningRate(s));
  return Math.max(0, Math.min(100, Math.round((a + b * Math.log(YEAR_DAYS)) * 100)));
}
