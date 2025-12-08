import React, { useState, useEffect } from 'react';
import { Card, Button, CircularLoader, NoticeBox } from '@dhis2/ui';
import i18n from '@dhis2/d2-i18n';
import { PluginProps, TrackerEnrollment } from './types';
import { getSystemCalendar } from './utils/dateUtils';
import { usePluginConfig } from './hooks/usePluginConfig';
import { useEnrollmentData } from './hooks/useEnrollmentData';
import { useContactCalculation } from './hooks/useContactCalculation';
import { useEventScheduling } from './hooks/useEventScheduling';
import { useAutoCalculation } from './hooks/useAutoCalculation';
import { PluginInputs } from './components/PluginInputs';
import { ResultsTable } from './components/ResultsTable';
import { ScheduleButton } from './components/ScheduleButton';
import { ContactScheduleDisplay } from './components/ContactScheduleDisplay';

const Plugin: React.FC<PluginProps> = ({ enrollmentId, eventId, teiId }) => {
  const [systemCalendar, setSystemCalendar] = useState<string>('gregory');

  const { config, loading: configLoading, error: configError } = usePluginConfig();
  
  const enrollmentIdFromProps = enrollmentId || null;
  const teiIdFromProps = teiId || null;
  const targetEventId = eventId || null;

  const { data: enrollmentData, loading: enrollmentLoading, refetch: refetchEnrollment } = useEnrollmentData(enrollmentIdFromProps || null);
  
  const {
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
  } = useContactCalculation({ publicHolidays: config.settings?.publicHolidays });

  const { isScheduling, scheduleContacts } = useEventScheduling();

  useEffect(() => {
    setSystemCalendar(config.settings?.calendar || getSystemCalendar());
  }, [config]);

  useAutoCalculation({
    enrollmentData,
    gaDataElementId: config.metadata.dataElements.gestationalAge,
    firstContactProgramStageId: config.metadata.programStages?.firstContact,
    targetEventId,
    autoCalculated,
    manualReset,
    publicHolidays: config.settings?.publicHolidays,
    onCalculated: setCalculatedContacts,
    onReferenceDateSet: setReferenceDateAndInput,
  });

  const handleScheduleContacts = async () => {
    const errorMsg = await scheduleContacts(
      enrollmentData,
      contacts,
      teiIdFromProps,
      config.metadata.programStages?.followUpContact,
      config.metadata.dataElements?.ancContactNumber,
      refetchEnrollment
    );
    if (errorMsg) setError(errorMsg);
  };

  if (configLoading || enrollmentLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '24px' }}>
        <CircularLoader />
      </div>
    );
  }

  if (configError && !config) {
    return (
      <NoticeBox error title={i18n.t('Configuration Error')}>
        {i18n.t('Unable to load plugin configuration from dataStore.')}
      </NoticeBox>
    );
  }

  if (config.metadata.dataElements.gestationalAge.includes('replace_with')) {
    return (
      <NoticeBox error title={i18n.t('Configuration Required')}>
        {i18n.t('Please update the ancContacts.config.json file or dataStore with your GA data element ID.')}
      </NoticeBox>
    );
  }

  return (
    <Card>
      <div style={{ padding: '16px' }}>
        <h3 style={{ marginTop: 0, marginBottom: '16px' }}>
          {i18n.t('ANC Contact Calculator')}
        </h3>

        {!autoCalculated && (
          <>
            <PluginInputs
              lmpDate={lmpDate}
              onLmpDateChange={setLmpDate}
              firstContactDateInput={firstContactDateInput}
              onFirstContactDateChange={setFirstContactDateInput}
              error={error}
            />
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <Button
                primary
                small
                onClick={handleCalculate}
                disabled={isCalculating || !lmpDate || !firstContactDateInput}
              >
                {isCalculating ? i18n.t('Calculating...') : i18n.t('Calculate Contacts')}
              </Button>
            </div>
          </>
        )}

        {isCalculating && (
          <div style={{ display: 'flex', justifyContent: 'center', margin: '16px 0' }}>
            <CircularLoader small />
          </div>
        )}

        {contacts.length > 0 && !isCalculating && (
          <div>
            {error && (
              <div style={{ marginBottom: '12px' }}>
                <NoticeBox error title={i18n.t('Error')}>
                  {error}
                </NoticeBox>
              </div>
            )}
            <div style={{ marginBottom: '12px' }}>
              <ContactScheduleDisplay
                contacts={contacts}
                referenceDate={referenceDate}
                systemCalendar={systemCalendar}
                dateFormat={config.settings?.dateFormat}
              />
            </div>
            <ResultsTable
              contacts={contacts}
              dateFormat={config.settings?.dateFormat}
              calendar={systemCalendar}
            />
            <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
              <Button small onClick={handleReset}>
                {i18n.t('Recalculate')}
              </Button>
              {(enrollmentIdFromProps || enrollmentData?.enrollment) && (
                <ScheduleButton
                  contacts={contacts}
                  enrollment={enrollmentData?.enrollment as TrackerEnrollment | undefined}
                  followUpContactProgramStageId={config.metadata.programStages?.followUpContact}
                  ancContactNumberDataElementId={config.metadata.dataElements?.ancContactNumber}
                  isScheduling={isScheduling}
                  onSchedule={handleScheduleContacts}
                />
              )}
            </div>
          </div>
        )}

        {!contacts.length && !isCalculating && !configLoading && autoCalculated && (
          <NoticeBox warning title={i18n.t('No Gestational Age Found')}>
            {i18n.t('Gestational age data not found in enrollment.')}
          </NoticeBox>
        )}
      </div>
    </Card>
  );
};

export default Plugin;
