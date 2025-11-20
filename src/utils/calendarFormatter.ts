import { format } from 'date-fns';

export function getSystemCalendar(): string {
  if (typeof Intl !== 'undefined' && Intl.DateTimeFormat) {
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        calendar: 'ethiopic',
      });
      formatter.format(new Date());
      return 'ethiopic';
    } catch {
      return 'gregory';
    }
  }
  return 'gregory';
}

export function formatDateWithCalendar(
  date: Date,
  calendar: string,
  dateFormat?: string
): string {
  if (calendar === 'gregory' || !calendar) {
    return format(date, dateFormat || 'dd/MM/yyyy');
  }

  try {
    const locale = calendar === 'ethiopic' ? 'am-ET' : 'en-US';
    const formatter = new Intl.DateTimeFormat(locale, {
      calendar: calendar as Intl.DateTimeFormatOptions['calendar'],
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });

    const parts = formatter.formatToParts(date);
    const year = parts.find((p) => p.type === 'year')?.value || '';
    const month = parts.find((p) => p.type === 'month')?.value || '';
    const day = parts.find((p) => p.type === 'day')?.value || '';

    if (dateFormat) {
      return dateFormat
        .replace('yyyy', year)
        .replace('MM', month)
        .replace('dd', day)
        .replace('yy', year.slice(-2));
    }

    return `${day}/${month}/${year}`;
  } catch (error) {
    console.warn(
      `Failed to format date with calendar ${calendar}, falling back to Gregorian:`,
      error
    );
    return format(date, dateFormat || 'dd/MM/yyyy');
  }
}

