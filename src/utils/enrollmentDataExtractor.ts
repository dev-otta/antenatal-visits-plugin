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

export function extractFirstVisitDate(
  enrollment: TrackerEnrollment,
  firstVisitProgramStageId?: string
): Date | null {
  if (!firstVisitProgramStageId) {
    return null;
  }

  const events = enrollment.events || [];
  const firstVisitEvent = events.find(
    (e) => e.programStage === firstVisitProgramStageId
  );

  if (firstVisitEvent?.occurredAt) {
    return new Date(firstVisitEvent.occurredAt);
  }

  return null;
}

