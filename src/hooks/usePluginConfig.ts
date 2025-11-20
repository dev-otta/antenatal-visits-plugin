import { useDataQuery } from '@dhis2/app-runtime';
import { PluginConfig } from '../types';
import config from '../ancvisits.config.json';

const configQuery = {
  config: {
    resource: 'dataStore/ancvisits/config',
  },
};

export function usePluginConfig() {
  const { data: configData, loading, error } = useDataQuery(configQuery);
  
  const pluginConfig = (configData?.config || config) as unknown as PluginConfig;
  
  return {
    config: pluginConfig,
    loading,
    error,
  };
}

