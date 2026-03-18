import React, { useEffect, useState } from 'react';
import { marketplaceService } from '../core/services/marketplaceService';
import Button from '../shared/components/Button';
import Loader from '../shared/components/Loader';

export default function Marketplace() {
  const [plugins, setPlugins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    marketplaceService.getPlugins()
      .then(res => setPlugins(res))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleInstall = async (pluginId) => {
    setLoading(true);
    await marketplaceService.installPlugin(pluginId);
    setPlugins(plugins.map(p => p.id === pluginId ? { ...p, installed: true } : p));
    setLoading(false);
  };

  if (loading && !plugins.length) return <Loader text="Connecting to Marketplace..." />;

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center justify-between border-b border-gray-200 pb-5">
        <div className="sm:flex-auto">
          <h1 className="text-3xl font-semibold leading-relaxed text-gray-900">Marketplace Plugins</h1>
          <p className="mt-2 text-sm text-gray-700">Extend your platform by installing new apps and integrations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {plugins.map(plugin => (
          <div key={plugin.id} className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 flex flex-col hover:border-blue-400 transition-colors">
            <div className="flex-1">
              <h3 className="text-lg font-medium text-gray-900 mb-2">{plugin.name}</h3>
              <p className="text-sm text-gray-500">{plugin.description}</p>
            </div>
            <div className="mt-6">
              <Button 
                variant={plugin.installed ? 'outline' : 'primary'}
                disabled={plugin.installed}
                onClick={() => handleInstall(plugin.id)}
                className="w-full"
              >
                {plugin.installed ? 'Installed' : 'Install Plugin'}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
