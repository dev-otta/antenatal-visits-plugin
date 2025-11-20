import { TrackerEvent } from '../types';
import { formatDateForAPI } from './dateUtils';

export function hasEventForDate(
  date: Date,
  events: TrackerEvent[],
  programStageId: string
): boolean {
  const dateStr = formatDateForAPI(date);
  return events.some((event) => {
    if (event.programStage !== programStageId) {
      return false;
    }
    const occurredAt = event.occurredAt
      ? formatDateForAPI(new Date(event.occurredAt))
      : null;
    const scheduledAt = event.scheduledAt
      ? formatDateForAPI(new Date(event.scheduledAt))
      : null;
    return occurredAt === dateStr || scheduledAt === dateStr;
  });
}

export function getScheduledVisitNumbers(
  events: TrackerEvent[],
  programStageId: string,
  ancVisitNumberDataElementId?: string
): Set<number> {
  const scheduledVisits = new Set<number>();

  events.forEach((event) => {
    if (event.programStage !== programStageId) {
      return;
    }

    if (ancVisitNumberDataElementId && event.dataValues) {
      const visitNumberValue = event.dataValues.find(
        (dv) => dv.dataElement === ancVisitNumberDataElementId
      );
      if (visitNumberValue) {
        const visitNum = parseInt(visitNumberValue.value, 10);
        if (!isNaN(visitNum) && visitNum > 0) {
          scheduledVisits.add(visitNum);
        }
      }
    }
  });

  return scheduledVisits;
}

