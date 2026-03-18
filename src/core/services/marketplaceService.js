import api from '../api/axiosInstance';

const MOCK_PLUGINS = [
  { id: 'pl_1', name: 'Stripe Integration', description: 'Process payments via Stripe', installed: true },
  { id: 'pl_2', name: 'Advanced Reporting', description: 'Unlock AI-driven BI reports', installed: false },
  { id: 'pl_3', name: 'Slack Notifications', description: 'Push alerts to your Slack workspace', installed: false }
];

export const marketplaceService = {
  getPlugins: async () => {
    // return (await api.get('/marketplace/plugins')).data;
    return new Promise(resolve => setTimeout(() => resolve(MOCK_PLUGINS), 400));
  },

  installPlugin: async (pluginId) => {
    // return (await api.post(`/marketplace/install`, { pluginId })).data;
    return new Promise(resolve => setTimeout(() => resolve({ success: true }), 1000));
  }
};
