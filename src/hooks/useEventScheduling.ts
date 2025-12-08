import { useState, useCallback } from 'react';
import { useDataMutation } from '@dhis2/app-runtime';
import i18n from '@dhis2/d2-i18n';
import { CalculatedContact, TrackerEnrollment } from '../types';
import { formatDateForAPI } from '../utils/dateUtils';
import {
  hasEventForDate,
  getScheduledContactNumbers,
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

  const scheduleContacts = useCallback(
    async (
      enrollmentData: { enrollment?: TrackerEnrollment } | undefined,
      contacts: CalculatedContact[],
      teiIdFromProps: string | null,
      followUpContactProgramStageId: string | undefined,
      ancContactNumberDataElementId: string | undefined,
      refetchEnrollment?: () => Promise<unknown>
    ): Promise<string | null> => {
      if (!enrollmentData?.enrollment || contacts.length === 0) {
        return i18n.t('No contacts to schedule');
      }

      setIsScheduling(true);

      try {
        const enrollment = enrollmentData.enrollment;
        const events = enrollment.events || [];

        if (
          !followUpContactProgramStageId ||
          followUpContactProgramStageId.includes('replace_with')
        ) {
          setIsScheduling(false);
          return i18n.t('Follow-up contact program stage not configured. Please update the config with followUpContact program stage ID.');
        }

        const trackedEntityInstanceId =
          teiIdFromProps ||
          enrollment.trackedEntityInstance ||
          enrollment.trackedEntity;

        if (!trackedEntityInstanceId) {
          setIsScheduling(false);
          return i18n.t('Unable to determine tracked entity instance. Please ensure the enrollment has a valid tracked entity instance.');
        }

        const scheduledContactNumbers = getScheduledContactNumbers(
          events,
          followUpContactProgramStageId,
          ancContactNumberDataElementId
        );

        const contactsToSchedule = contacts.filter((c) => {
          if (c.contactNumber <= 1) return false;
          if (scheduledContactNumbers.has(c.contactNumber)) return false;
          if (hasEventForDate(c.contactDate, events, followUpContactProgramStageId))
            return false;
          return true;
        });

        if (contactsToSchedule.length === 0) {
          setIsScheduling(false);
          return i18n.t('All contacts are already scheduled or completed.');
        }

        const errors: string[] = [];

        for (const contact of contactsToSchedule) {
          try {
            const dataValues: Array<{ dataElement: string; value: string }> = [];

            if (ancContactNumberDataElementId) {
              dataValues.push({
                dataElement: ancContactNumberDataElementId,
                value: contact.contactNumber.toString(),
              });
            }

            await createEvent({
              programStage: followUpContactProgramStageId,
              orgUnit: enrollment.orgUnit || '',
              enrollment: enrollment.enrollment || '',
              program: enrollment.program || '',
              trackedEntityInstance: trackedEntityInstanceId,
              dueDate: formatDateForAPI(contact.contactDate),
              status: 'SCHEDULE',
              dataValues,
            });
          } catch (err) {
            const errorMsg =
              (err as Error)?.message ||
              (err as object)?.toString() ||
              'Unknown error';
            errors.push(`Contact ${contact.contactNumber}: ${errorMsg}`);
            console.error(`Error scheduling contact ${contact.contactNumber}:`, err);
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
        return i18n.t('Error scheduling contacts: {{error}}', { error: errorMsg, nsSeparator: '~:~' });
      }
    },
    [createEvent]
  );

  return {
    isScheduling,
    scheduleContacts,
  };
}
