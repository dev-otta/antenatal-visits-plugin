import { useState, useCallback } from 'react';
import i18n from '@dhis2/d2-i18n';
import { calculateAncDates } from '../utils/ancCalculation';
import { formatDateForAPI } from '../utils/dateUtils';
import { CalculatedContact } from '../types';

interface UseContactCalculationProps {
  publicHolidays?: string[];
}

export function useContactCalculation({ publicHolidays = [] }: UseContactCalculationProps = {}) {
  const [lmpDate, setLmpDate] = useState<string>('');
  const [firstContactDateInput, setFirstContactDateInput] = useState<string>('');
  const [contacts, setContacts] = useState<CalculatedContact[]>([]);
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

    if (!firstContactDateInput) {
      setError(i18n.t('Please enter the first contact date'));
      return;
    }

    const currentGA = parseInt(lmpDate, 10);
    if (isNaN(currentGA)) {
      setError(i18n.t('Please enter a valid number for gestational age'));
      return;
    }

    const firstContactDate = new Date(firstContactDateInput);
    if (isNaN(firstContactDate.getTime())) {
      setError(i18n.t('Please enter a valid first contact date'));
      return;
    }

    setIsCalculating(true);
    setManualReset(false);
    try {
      setReferenceDate(firstContactDate);
      setContacts(calculateAncDates(currentGA, firstContactDate, publicHolidays));
      setAutoCalculated(true);
    } catch (err) {
      setError(i18n.t('Error calculating contact dates.'));
    } finally {
      setIsCalculating(false);
    }
  }, [lmpDate, firstContactDateInput, publicHolidays]);

  const handleReset = useCallback(() => {
    setLmpDate('');
    setFirstContactDateInput('');
    setContacts([]);
    setError('');
    setAutoCalculated(false);
    setManualReset(true);
  }, []);

  const setCalculatedContacts = useCallback((newContacts: CalculatedContact[], refDate: Date) => {
    setContacts(newContacts);
    setReferenceDate(refDate);
    setFirstContactDateInput(formatDateForAPI(refDate));
    setAutoCalculated(true);
  }, []);

  const setReferenceDateAndInput = useCallback((date: Date, dateStr: string) => {
    setReferenceDate(date);
    setFirstContactDateInput(dateStr);
  }, []);

  return {
    lmpDate,
    setLmpDate,
    firstContactDateInput,
    setFirstContactDateInput,
    contacts,
    error,
    setError,
    isCalculating,
    autoCalculated,
    referenceDate,
    manualReset,
    handleCalculate,
    handleReset,
    setCalculatedContacts,
    setReferenceDateAndInput,
  };
}
