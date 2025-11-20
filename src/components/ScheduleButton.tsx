import React from 'react';
import { Button } from '@dhis2/ui';
import i18n from '@dhis2/d2-i18n';
import { CalculatedVisit, TrackerEnrollment } from '../types';
import {
  hasEventForDate,
  getScheduledVisitNumbers,
} from '../utils/eventScheduler';

interface ScheduleButtonProps {
  visits: CalculatedVisit[];
  enrollment: TrackerEnrollment | undefined;
  followUpVisitProgramStageId: string | undefined;
  ancVisitNumberDataElementId: string | undefined;
  isScheduling: boolean;
  onSchedule: () => void;
}

export const ScheduleButton: React.FC<ScheduleButtonProps> = ({
  visits,
  enrollment,
  followUpVisitProgramStageId,
  ancVisitNumberDataElementId,
  isScheduling,
  onSchedule,
}) => {
  const events = enrollment?.events || [];
  const scheduledVisitNumbers = followUpVisitProgramStageId
    ? getScheduledVisitNumbers(
        events,
        followUpVisitProgramStageId,
        ancVisitNumberDataElementId
      )
    : new Set<number>();

  const visitsToSchedule = visits.filter((v) => {
    if (v.visitNumber <= 1) return false;
    if (scheduledVisitNumbers.has(v.visitNumber)) return false;
    if (
      followUpVisitProgramStageId &&
      hasEventForDate(v.visitDate, events, followUpVisitProgramStageId)
    )
      return false;
    return true;
  });

  const allScheduled = visitsToSchedule.length === 0;
  const visitNumbers = visitsToSchedule.map((v) => v.visitNumber);
  const minVisit = visitNumbers.length > 0 ? Math.min(...visitNumbers) : null;
  const maxVisit = visitNumbers.length > 0 ? Math.max(...visitNumbers) : null;
  const buttonText =
    minVisit && maxVisit
      ? i18n.t('Schedule Visits ({{range}})', { range: `${minVisit}-${maxVisit}` })
      : i18n.t('Schedule Visits ({{range}})', { range: '2-8' });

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
        ? i18n.t('All Visits Scheduled')
        : buttonText}
    </Button>
  );
};
