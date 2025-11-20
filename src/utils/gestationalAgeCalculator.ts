import { subWeeks } from 'date-fns';

export function calculateLmpFromGestationalAge(
  currentGestationalAge: number,
  referenceDate: Date = new Date()
): Date {
  return subWeeks(referenceDate, currentGestationalAge);
}

export function calculateGestationalAgeFromDates(
  lmpDate: Date,
  currentDate: Date
): number {
  const daysFromLmp = Math.floor(
    (currentDate.getTime() - lmpDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  return Math.floor(daysFromLmp / 7);
}

