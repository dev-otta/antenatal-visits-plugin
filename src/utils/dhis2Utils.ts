export function getDhis2BaseUrl(): string {
  if (typeof window === 'undefined') return '';

  const parentConfig = (window.parent as Window & { DHIS_CONFIG?: { baseUrl?: string } })
    ?.DHIS_CONFIG?.baseUrl;
  const selfConfig = (window as Window & { DHIS_CONFIG?: { baseUrl?: string } }).DHIS_CONFIG
    ?.baseUrl;
  const metaTag = document
    .querySelector('meta[name="dhis2-base-url"]')
    ?.getAttribute('content');

  if (parentConfig && parentConfig !== '__DHIS2_BASE_URL__') return parentConfig;
  if (selfConfig && selfConfig !== '__DHIS2_BASE_URL__') return selfConfig;
  if (metaTag && metaTag !== '__DHIS2_BASE_URL__') return metaTag;

  const pathParts = window.location.pathname.split('/').filter(Boolean);
  return pathParts.length > 0 ? `/${pathParts[0]}` : '';
}

