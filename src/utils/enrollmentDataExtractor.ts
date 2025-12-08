import { TrackerEnrollment } from '../types';

export function extractGestationalAge(
  enrollment: TrackerEnrollment,
  gaDataElementId: string
): number | null {
  const events = enrollment.events || [];

  for (const event of events) {
    if (event.dataValues) {
      const dataValue = event.dataValues.find(
        (dv) => dv.dataElement === gaDataElementId
      );
      if (dataValue) {
        const value = parseFloat(dataValue.value);
        if (!isNaN(value) && value > 0) {
          return value;
        }
      }
    }
  }

  return null;
}

export function extractFirstContactDate(
  enrollment: TrackerEnrollment,
  firstContactProgramStageId?: string
): Date | null {
  if (!firstContactProgramStageId) {
    return null;
  }

  const events = enrollment.events || [];
  const firstContactEvent = events.find(
    (e) => e.programStage === firstContactProgramStageId
  );

  if (firstContactEvent?.occurredAt) {
    return new Date(firstContactEvent.occurredAt);
  }

  return null;
}
