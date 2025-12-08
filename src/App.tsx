import React, { useState } from 'react';
import { Card, Button, CircularLoader, NoticeBox } from '@dhis2/ui';
import i18n from '@dhis2/d2-i18n';
import { LmpInput } from './components/LmpInput';
import { ResultsTable } from './components/ResultsTable';
import { calculateAncDates } from './utils/ancCalculation';
import { CalculatedContact } from './types';
import classes from './App.module.css';

const App: React.FC = () => {
  const [lmpDate, setLmpDate] = useState<string>('');
  const [contacts, setContacts] = useState<CalculatedContact[]>([]);
  const [error, setError] = useState<string>('');
  const [isCalculating, setIsCalculating] = useState<boolean>(false);

  const handleCalculate = () => {
    setError('');

    if (!lmpDate) {
      setError(i18n.t('Please enter the gestational age'));
      return;
    }

    try {
      setIsCalculating(true);
      const gestationalAge = parseInt(lmpDate, 10);
      if (isNaN(gestationalAge)) {
        setError(i18n.t('Please enter a valid gestational age'));
        setIsCalculating(false);
        return;
      }
      const calculatedContacts = calculateAncDates(gestationalAge);
      setContacts(calculatedContacts);
    } catch (err) {
      setError(i18n.t('Error calculating contact dates. Please check the date format.'));
      console.error(err);
    } finally {
      setIsCalculating(false);
    }
  };

  const handleReset = () => {
    setLmpDate('');
    setContacts([]);
    setError('');
  };

  return (
    <div className={classes.container}>
      <Card>
        <div style={{ padding: '24px' }}>
          <h1>{i18n.t('Antenatal Contact Date Calculator')}</h1>
          <p style={{ marginBottom: '24px', color: '#6b7280' }}>
            {i18n.t('Calculate the recommended dates for all 8 antenatal care contacts based on the Last Menstrual Period (LMP).')}
          </p>

          <div style={{ marginBottom: '24px', maxWidth: '400px' }}>
            <LmpInput value={lmpDate} onChange={setLmpDate} error={error} />
          </div>

          <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
            <Button
              primary
              onClick={handleCalculate}
              disabled={isCalculating || !lmpDate}
            >
              {isCalculating ? i18n.t('Calculating...') : i18n.t('Calculate Contact Dates')}
            </Button>
            <Button onClick={handleReset} disabled={isCalculating}>
              {i18n.t('Reset')}
            </Button>
          </div>

          {isCalculating && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                margin: '24px 0',
              }}
            >
              <CircularLoader />
            </div>
          )}

          {contacts.length > 0 && !isCalculating && (
            <div style={{ marginTop: '32px' }}>
              <h2 style={{ marginBottom: '16px' }}>
                {i18n.t('Calculated Contact Schedule')}
              </h2>
              <NoticeBox title={i18n.t('Contact Schedule Generated')}>
                {i18n.t('The following contact dates are calculated based on WHO guidelines and gestational age at each contact.')}
              </NoticeBox>
              <div style={{ marginTop: '16px' }}>
                <ResultsTable contacts={contacts} />
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default App;
