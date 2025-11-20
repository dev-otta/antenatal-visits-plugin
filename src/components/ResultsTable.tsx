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
  visits,
  dateFormat = 'dd/MM/yyyy',
  calendar = 'gregory',
}) => {
  if (visits.length === 0) {
    return null;
  }

  return (
    <Table>
      <TableHead>
        <TableRowHead>
          <TableCellHead>{i18n.t('Visit Number')}</TableCellHead>
          <TableCellHead>{i18n.t('Recommended Visit Date')}</TableCellHead>
          <TableCellHead>{i18n.t('Gestational Age (Weeks)')}</TableCellHead>
        </TableRowHead>
      </TableHead>
      <TableBody>
        {visits.map((visit) => (
          <TableRow key={visit.visitNumber}>
            <TableCell>
              {i18n.t('ANC {{number}}', { number: visit.visitNumber })}
            </TableCell>
            <TableCell>
              {formatDateWithCalendar(visit.visitDate, calendar, dateFormat)}
            </TableCell>
            <TableCell>{visit.gestationalAgeWeeks}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
