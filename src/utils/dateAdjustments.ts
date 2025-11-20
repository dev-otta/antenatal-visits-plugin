import { addDays, getDay } from 'date-fns';

export function adjustToWeekday(date: Date): Date {
  const dayOfWeek = getDay(date);

  if (dayOfWeek === 0) {
    return addDays(date, 1);
  }

  if (dayOfWeek === 6) {
    return addDays(date, 2);
  }

  return date;
}

