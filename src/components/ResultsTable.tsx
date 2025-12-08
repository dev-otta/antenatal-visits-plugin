import React from 'react';
import {
  Table,
  TableHead,
  TableRowHead,
  TableCellHead,
  TableBody,
  TableRow,
  TableCell,
} from '@dhis2/ui';
import i18n from '@dhis2/d2-i18n';
import { ResultsTableProps } from '../types';
import { formatDateWithCalendar } from '../utils/dateUtils';

export const ResultsTable: React.FC<ResultsTableProps> = ({
  contacts,
  dateFormat = 'dd/MM/yyyy',
  calendar = 'gregory',
}) => {
  if (contacts.length === 0) {
    return null;
  }

  return (
    <Table>
      <TableHead>
        <TableRowHead>
          <TableCellHead>{i18n.t('Contact Number')}</TableCellHead>
          <TableCellHead>{i18n.t('Recommended Contact Date')}</TableCellHead>
          <TableCellHead>{i18n.t('Gestational Age (Weeks)')}</TableCellHead>
        </TableRowHead>
      </TableHead>
      <TableBody>
        {contacts.map((contact) => (
          <TableRow key={contact.contactNumber}>
            <TableCell>
              {i18n.t('ANC {{number}}', { number: contact.contactNumber })}
            </TableCell>
            <TableCell>
              {formatDateWithCalendar(contact.contactDate, calendar, dateFormat)}
            </TableCell>
            <TableCell>{contact.gestationalAgeWeeks}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
