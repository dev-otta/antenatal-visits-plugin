import { addDays, getDay, format } from 'date-fns';

function isWeekend(date: Date): boolean {
  const dayOfWeek = getDay(date);
  return dayOfWeek === 0 || dayOfWeek === 6;
}

function isPublicHoliday(date: Date, publicHolidays: string[]): boolean {
  if (!publicHolidays || publicHolidays.length === 0) {
    return false;
  }
  const monthDay = format(date, 'MM-dd');
  return publicHolidays.includes(monthDay);
}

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

export function adjustToWorkingDay(date: Date, publicHolidays: string[] = []): Date {
  let adjustedDate = date;
  
  while (isWeekend(adjustedDate) || isPublicHoliday(adjustedDate, publicHolidays)) {
    adjustedDate = addDays(adjustedDate, 1);
  }
  
  return adjustedDate;
}

