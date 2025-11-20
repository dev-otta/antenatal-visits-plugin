import { useState, useCallback } from 'react';
import { useDataMutation } from '@dhis2/app-runtime';
import i18n from '@dhis2/d2-i18n';
import { CalculatedVisit, TrackerEnrollment } from '../types';
import { formatDateForAPI } from '../utils/dateUtils';
import {
  hasEventForDate,
  getScheduledVisitNumbers,
} from '../utils/eventScheduler';

export function useEventScheduling() {
  const [isScheduling, setIsScheduling] = useState<boolean>(false);

  const [createEvent] = useDataMutation({
    resource: 'events',
    type: 'create',
    data: ({
      programStage,
      orgUnit,
      enrollment,
      program,
      trackedEntityInstance,
      dueDate,
      status,
      dataValues,
    }: {
      programStage: string;
      orgUnit: string;
      enrollment: string;
      program: string;
      trackedEntityInstance: string;
      dueDate: string;
      status: string;
      dataValues: { dataElement: string; value: string }[];
    }) => ({
      programStage,
      orgUnit,
      enrollment,
      program,
      trackedEntityInstance,
      dueDate,
      status,
      dataValues: dataValues || [],
    }),
  });

  const scheduleVisits = useCallback(
    async (
      enrollmentData: { enrollment?: TrackerEnrollment } | undefined,
      visits: CalculatedVisit[],
      teiIdFromProps: string | null,
      followUpVisitProgramStageId: string | undefined,
      ancVisitNumberDataElementId: string | undefined,
      refetchEnrollment?: () => Promise<unknown>
    ): Promise<string | null> => {
      if (!enrollmentData?.enrollment || visits.length === 0) {
        return i18n.t('No visits to schedule');
      }

      setIsScheduling(true);

      try {
        const enrollment = enrollmentData.enrollment;
        const events = enrollment.events || [];

        if (
          !followUpVisitProgramStageId ||
          followUpVisitProgramStageId.includes('replace_with')
        ) {
          setIsScheduling(false);
          return i18n.t('Follow-up visit program stage not configured. Please update the config with followUpVisit program stage ID.');
        }

        const trackedEntityInstanceId =
          teiIdFromProps ||
          enrollment.trackedEntityInstance ||
          enrollment.trackedEntity;

        if (!trackedEntityInstanceId) {
          setIsScheduling(false);
          return i18n.t('Unable to determine tracked entity instance. Please ensure the enrollment has a valid tracked entity instance.');
        }

        const scheduledVisitNumbers = getScheduledVisitNumbers(
          events,
          followUpVisitProgramStageId,
          ancVisitNumberDataElementId
        );

        const visitsToSchedule = visits.filter((v) => {
          if (v.visitNumber <= 1) return false;
          if (scheduledVisitNumbers.has(v.visitNumber)) return false;
          if (hasEventForDate(v.visitDate, events, followUpVisitProgramStageId))
            return false;
          return true;
        });

        if (visitsToSchedule.length === 0) {
          setIsScheduling(false);
          return i18n.t('All visits are already scheduled or completed.');
        }

        const errors: string[] = [];

        for (const visit of visitsToSchedule) {
          try {
            const dataValues: Array<{ dataElement: string; value: string }> = [];

            if (ancVisitNumberDataElementId) {
              dataValues.push({
                dataElement: ancVisitNumberDataElementId,
                value: visit.visitNumber.toString(),
              });
            }

            await createEvent({
              programStage: followUpVisitProgramStageId,
              orgUnit: enrollment.orgUnit || '',
              enrollment: enrollment.enrollment || '',
              program: enrollment.program || '',
              trackedEntityInstance: trackedEntityInstanceId,
              dueDate: formatDateForAPI(visit.visitDate),
              status: 'SCHEDULE',
              dataValues,
            });
          } catch (err) {
            const errorMsg =
              (err as Error)?.message ||
              (err as object)?.toString() ||
              'Unknown error';
            errors.push(`Visit ${visit.visitNumber}: ${errorMsg}`);
            console.error(`Error scheduling visit ${visit.visitNumber}:`, err);
          }
        }

        if (errors.length > 0) {
          setIsScheduling(false);
          return i18n.t('Some events could not be scheduled: {{errors}}', {
            nsSeparator: '~:~',
          })
        } else {
          if (refetchEnrollment) {
            await refetchEnrollment();
          }
        }

        setIsScheduling(false);
        return null;
      } catch (err) {
        const errorMsg =
          (err as Error)?.message ||
          (err as object)?.toString() ||
          'Unknown error';
        console.error(err);
        setIsScheduling(false);
        return i18n.t('Error scheduling visits: {{error}}', { error: errorMsg, nsSeparator: '~:~' });
      }
    },
    [createEvent]
  );

  return {
    isScheduling,
    scheduleVisits,
  };
}
