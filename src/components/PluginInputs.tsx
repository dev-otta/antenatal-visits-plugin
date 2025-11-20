import React from 'react';
import { InputField } from '@dhis2/ui';
import i18n from '@dhis2/d2-i18n';
import { LmpInput } from './LmpInput';

interface PluginInputsProps {
  lmpDate: string;
  onLmpDateChange: (value: string) => void;
  firstVisitDateInput: string;
  onFirstVisitDateChange: (value: string) => void;
  error: string;
}

export const PluginInputs: React.FC<PluginInputsProps> = ({
  lmpDate,
  onLmpDateChange,
  firstVisitDateInput,
  onFirstVisitDateChange,
  error,
}) => {
  return (
    <div
      style={{
        marginBottom: '16px',
        maxWidth: '300px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <LmpInput value={lmpDate} onChange={onLmpDateChange} error={error} />
      <InputField
        label={i18n.t('First Visit Date')}
        type="date"
        value={firstVisitDateInput}
        onChange={({ value }: { value?: string }) =>
          onFirstVisitDateChange(value || '')
        }
        error={!!error && !lmpDate}
        validationText={error && !lmpDate ? error : undefined}
        required
      />
    </div>
  );
};
