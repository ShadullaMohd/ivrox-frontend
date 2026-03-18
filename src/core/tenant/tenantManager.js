export const tenantManager = {
  getTenantId: () => {
    // Attempt to get from localStorage first
    const storedTenant = localStorage.getItem('tenantId');
    if (storedTenant) return storedTenant;

    // Optional: read from subdomain fallback
    const host = window.location.hostname;
    const parts = host.split('.');
    
    // If we have at least 3 parts (e.g., tenant.domain.com)
    if (parts.length >= 3) {
      return parts[0];
    }

    return 'default-tenant';
  },

  setTenantId: (tenantId) => {
    if (tenantId) {
      localStorage.setItem('tenantId', tenantId);
    }
  },

  clearTenantId: () => {
    localStorage.removeItem('tenantId');
  }
};
