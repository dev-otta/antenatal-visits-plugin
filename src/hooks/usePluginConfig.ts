import { useDataQuery } from '@dhis2/app-runtime';
import { PluginConfig } from '../types';
import config from '../ancContacts.config.json';

const configQuery = {
  config: {
    resource: 'dataStore/ancContacts/config',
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

