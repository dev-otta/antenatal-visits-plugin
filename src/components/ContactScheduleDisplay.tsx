import React from 'react';
import { NoticeBox } from '@dhis2/ui';
import i18n from '@dhis2/d2-i18n';
import { CalculatedContact } from '../types';
import { formatDateWithCalendar } from '../utils/dateUtils';

interface ContactScheduleDisplayProps {
  contacts: CalculatedContact[];
  referenceDate: Date;
  systemCalendar: string;
  dateFormat?: string;
}

export const ContactScheduleDisplay: React.FC<ContactScheduleDisplayProps> = ({
  contacts,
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
    <NoticeBox title={i18n.t('Recommended Contact Schedule')}>
      {i18n.t('Based on GA at first contact: {{weeks}} weeks and first contact date:', {
        weeks: contacts[0].gestationalAgeWeeks,
        nsSeparator: '~:~',
      })}
      {' '}{formattedDate}
    </NoticeBox>
  );
};
