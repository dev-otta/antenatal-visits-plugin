import { useEffect } from 'react';
import { TrackerEnrollment } from '../types';
import { calculateAncDates } from '../utils/ancCalculation';
import { formatDateForAPI, getDhis2BaseUrl } from '../utils/dateUtils';
import {
  extractGestationalAge,
  extractFirstContactDate,
} from '../utils/enrollmentDataExtractor';

interface UseAutoCalculationProps {
  enrollmentData: { enrollment?: TrackerEnrollment } | undefined;
  gaDataElementId: string;
  firstContactProgramStageId?: string;
  targetEventId: string | null;
  autoCalculated: boolean;
  manualReset: boolean;
  publicHolidays?: string[];
  onCalculated: (contacts: ReturnType<typeof calculateAncDates>, referenceDate: Date) => void;
  onReferenceDateSet: (date: Date, dateStr: string) => void;
}

export function useAutoCalculation({
  enrollmentData,
  gaDataElementId,
  firstContactProgramStageId,
  targetEventId,
  autoCalculated,
  manualReset,
  publicHolidays = [],
  onCalculated,
  onReferenceDateSet,
}: UseAutoCalculationProps) {
  useEffect(() => {
    if (
      autoCalculated ||
      manualReset ||
      !enrollmentData?.enrollment ||
      !gaDataElementId ||
      gaDataElementId.includes('replace_with')
    ) {
      return;
    }

    const enrollment = enrollmentData.enrollment;

    const firstContactDate = extractFirstContactDate(
      enrollment,
      firstContactProgramStageId
    );
    if (firstContactDate) {
      onReferenceDateSet(firstContactDate, formatDateForAPI(firstContactDate));
    }

    const gestationalAge = extractGestationalAge(enrollment, gaDataElementId);
    if (gestationalAge) {
      const refDate = firstContactDate || new Date();
      const contacts = calculateAncDates(gestationalAge, refDate, publicHolidays);
      onCalculated(contacts, refDate);
      return;
    }

    if (targetEventId) {
      const baseUrl = getDhis2BaseUrl();

      fetch(`${baseUrl}/api/tracker/events/${targetEventId}.json?`, {
        credentials: 'include',
        headers: { Accept: 'application/json' },
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((eventData) => {
          if (!eventData?.dataValues) return;

          const dataValue = eventData.dataValues.find(
            (dv: { dataElement: string }) => dv.dataElement === gaDataElementId
          );
          if (dataValue) {
            const value = parseFloat(dataValue.value);
            if (!isNaN(value) && value > 0) {
              const refDate = firstContactDate || new Date();
              const contacts = calculateAncDates(value, refDate, publicHolidays);
              onCalculated(contacts, refDate);
            }
          }
        })
        .catch(() => {});
    }
  }, [
    autoCalculated,
    manualReset,
    enrollmentData,
    gaDataElementId,
    firstContactProgramStageId,
    targetEventId,
    publicHolidays,
    onCalculated,
    onReferenceDateSet,
  ]);
}
