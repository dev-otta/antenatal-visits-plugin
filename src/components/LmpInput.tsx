import React from 'react';
import { InputField } from '@dhis2/ui';
import i18n from '@dhis2/d2-i18n';
import { LmpInputProps } from '../types';

export const LmpInput: React.FC<LmpInputProps> = ({ value, onChange, error }) => {
  return (
    <InputField
      label={i18n.t('Gestational Age (weeks)')}
      type="number"
      value={value}
      onChange={({ value }: { value?: string }) => onChange(value || '')}
      error={!!error}
      validationText={error}
      required
    />
  );
};
