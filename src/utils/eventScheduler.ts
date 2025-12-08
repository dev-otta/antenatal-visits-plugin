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

export function getScheduledContactNumbers(
  events: TrackerEvent[],
  programStageId: string,
  ancContactNumberDataElementId?: string
): Set<number> {
  const scheduledContacts = new Set<number>();

  events.forEach((event) => {
    if (event.programStage !== programStageId) {
      return;
    }

    if (ancContactNumberDataElementId && event.dataValues) {
      const contactNumberValue = event.dataValues.find(
        (dv) => dv.dataElement === ancContactNumberDataElementId
      );
      if (contactNumberValue) {
        const contactNum = parseInt(contactNumberValue.value, 10);
        if (!isNaN(contactNum) && contactNum > 0) {
          scheduledContacts.add(contactNum);
        }
      }
    }
  });

  return scheduledContacts;
}
