import { useState, useCallback } from 'react';
import i18n from '@dhis2/d2-i18n';
import { calculateAncDates } from '../utils/ancCalculation';
import { formatDateForAPI } from '../utils/dateUtils';
import { CalculatedVisit } from '../types';

interface UseVisitCalculationProps {
  publicHolidays?: string[];
}

export function useVisitCalculation({ publicHolidays = [] }: UseVisitCalculationProps = {}) {
  const [lmpDate, setLmpDate] = useState<string>('');
  const [firstVisitDateInput, setFirstVisitDateInput] = useState<string>('');
  const [visits, setVisits] = useState<CalculatedVisit[]>([]);
  const [error, setError] = useState<string>('');
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [autoCalculated, setAutoCalculated] = useState<boolean>(false);
  const [referenceDate, setReferenceDate] = useState<Date>(new Date());
  const [manualReset, setManualReset] = useState<boolean>(false);

  const handleCalculate = useCallback(() => {
    setError('');
    if (!lmpDate) {
      setError(i18n.t('Please enter the gestational age'));
      return;
    }

    if (!firstVisitDateInput) {
      setError(i18n.t('Please enter the first visit date'));
      return;
    }

    const currentGA = parseInt(lmpDate, 10);
    if (isNaN(currentGA)) {
      setError(i18n.t('Please enter a valid number for gestational age'));
      return;
    }

    const firstVisitDate = new Date(firstVisitDateInput);
    if (isNaN(firstVisitDate.getTime())) {
      setError(i18n.t('Please enter a valid first visit date'));
      return;
    }

    setIsCalculating(true);
    setManualReset(false);
    try {
      setReferenceDate(firstVisitDate);
      setVisits(calculateAncDates(currentGA, firstVisitDate, publicHolidays));
      setAutoCalculated(true);
    } catch (err) {
      setError(i18n.t('Error calculating visit dates.'));
    } finally {
      setIsCalculating(false);
    }
  }, [lmpDate, firstVisitDateInput, publicHolidays]);

  const handleReset = useCallback(() => {
    setLmpDate('');
    setFirstVisitDateInput('');
    setVisits([]);
    setError('');
    setAutoCalculated(false);
    setManualReset(true);
  }, []);

  const setCalculatedVisits = useCallback((newVisits: CalculatedVisit[], refDate: Date) => {
    setVisits(newVisits);
    setReferenceDate(refDate);
    setFirstVisitDateInput(formatDateForAPI(refDate));
    setAutoCalculated(true);
  }, []);

  const setReferenceDateAndInput = useCallback((date: Date, dateStr: string) => {
    setReferenceDate(date);
    setFirstVisitDateInput(dateStr);
  }, []);

  return {
    lmpDate,
    setLmpDate,
    firstVisitDateInput,
    setFirstVisitDateInput,
    visits,
    error,
    setError,
    isCalculating,
    autoCalculated,
    referenceDate,
    manualReset,
    handleCalculate,
    handleReset,
    setCalculatedVisits,
    setReferenceDateAndInput,
  };
}
