import { isSameDay, format } from 'date-fns';

export { adjustToWeekday, adjustToWorkingDay } from './dateAdjustments';
export { formatDateWithCalendar, getSystemCalendar } from './calendarFormatter';
export { getDhis2BaseUrl } from './dhis2Utils';

export function isToday(date: Date): boolean {
  return isSameDay(date, new Date());
}

export function formatDateForAPI(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}
