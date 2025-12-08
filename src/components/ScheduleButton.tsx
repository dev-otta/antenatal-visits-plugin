import React from 'react';
import { Button } from '@dhis2/ui';
import i18n from '@dhis2/d2-i18n';
import { CalculatedContact, TrackerEnrollment } from '../types';
import {
  hasEventForDate,
  getScheduledContactNumbers,
} from '../utils/eventScheduler';

interface ScheduleButtonProps {
  contacts: CalculatedContact[];
  enrollment: TrackerEnrollment | undefined;
  followUpContactProgramStageId: string | undefined;
  ancContactNumberDataElementId: string | undefined;
  isScheduling: boolean;
  onSchedule: () => void;
}

export const ScheduleButton: React.FC<ScheduleButtonProps> = ({
  contacts,
  enrollment,
  followUpContactProgramStageId,
  ancContactNumberDataElementId,
  isScheduling,
  onSchedule,
}) => {
  const events = enrollment?.events || [];
  const scheduledContactNumbers = followUpContactProgramStageId
    ? getScheduledContactNumbers(
        events,
        followUpContactProgramStageId,
        ancContactNumberDataElementId
      )
    : new Set<number>();

  const contactsToSchedule = contacts.filter((c) => {
    if (c.contactNumber <= 1) return false;
    if (scheduledContactNumbers.has(c.contactNumber)) return false;
    if (
      followUpContactProgramStageId &&
      hasEventForDate(c.contactDate, events, followUpContactProgramStageId)
    )
      return false;
    return true;
  });

  const allScheduled = contactsToSchedule.length === 0;
  const contactNumbers = contactsToSchedule.map((c) => c.contactNumber);
  const minContact = contactNumbers.length > 0 ? Math.min(...contactNumbers) : null;
  const maxContact = contactNumbers.length > 0 ? Math.max(...contactNumbers) : null;
  const buttonText =
    minContact && maxContact
      ? i18n.t('Schedule Contacts ({{range}})', { range: `${minContact}-${maxContact}` })
      : i18n.t('Schedule Contacts ({{range}})', { range: '2-8' });

  return (
    <Button
      primary
      small
      onClick={onSchedule}
      disabled={isScheduling || allScheduled}
    >
      {isScheduling
        ? i18n.t('Scheduling...')
        : allScheduled
        ? i18n.t('All Contacts Scheduled')
        : buttonText}
    </Button>
  );
};
