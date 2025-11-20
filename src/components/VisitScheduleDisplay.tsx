import React from 'react';
import { NoticeBox } from '@dhis2/ui';
import i18n from '@dhis2/d2-i18n';
import { CalculatedVisit } from '../types';
import { formatDateWithCalendar } from '../utils/dateUtils';

interface VisitScheduleDisplayProps {
  visits: CalculatedVisit[];
  referenceDate: Date;
  systemCalendar: string;
  dateFormat?: string;
}

export const VisitScheduleDisplay: React.FC<VisitScheduleDisplayProps> = ({
  visits,
  referenceDate,
  systemCalendar,
  dateFormat,
}) => {
  const formattedDate = formatDateWithCalendar(
    referenceDate,
    systemCalendar,
    dateFormat || 'dd/MM/yyyy'
  );

  return (
    <NoticeBox title={i18n.t('Recommended Visit Schedule')}>
      {i18n.t('Based on GA at first visit: {{weeks}} weeks and first visit date:', {
        weeks: visits[0].gestationalAgeWeeks,
        nsSeparator: '~:~',
      })}
      {' '}{formattedDate}
    </NoticeBox>
  );
};
