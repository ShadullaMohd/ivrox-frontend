import React, { useEffect, useState } from 'react';
import { dashboardService } from '../../core/services/dashboardService';
import Loader from '../../shared/components/Loader';
import {
  PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts';

const COLORS = ['#14b8a6', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 backdrop-blur-md border border-surface-200 p-4 rounded-xl shadow-xl">
        <p className="font-bold text-surface-800 mb-1">{label || payload[0].name}</p>
        <p className="text-brand-600 font-medium">
          {new Intl.NumberFormat('en-US').format(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
};

export default function DashboardRenderer({ userRole }) {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardService.getDashboardConfig(userRole)
      .then(res => setConfig(res))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [userRole]);

  if (loading) return <Loader text="Assembling Insights..." />;
  if (!config) return <div className="p-8 text-center text-surface-500">No dashboard configurations found.</div>;

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-6">
      {config.widgets.map((widget, idx) => {
        const animationDelay = `${idx * 100}ms`;

        if (widget.type === 'metric') {
          return (
            <div 
              key={widget.id} 
              className="bg-white rounded-xl shadow-sm border border-surface-200 p-5 flex flex-col justify-center hover:shadow-md hover:border-brand-200 transition-all duration-300 animate-slide-up"
              style={{ animationDelay }}
            >
              <div className="flex items-center justify-between">
                <dt className="text-xs font-semibold text-surface-500 truncate tracking-wide uppercase">{widget.title}</dt>
                <div className={`flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold ${
                  widget.trend.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {widget.trend}
                </div>
              </div>
              <dd className="mt-2">
                <p className="text-2xl font-bold text-surface-900 font-outfit tracking-tight">{widget.value}</p>
              </dd>
            </div>
          );
        }

        if (widget.type === 'bar') {
          return (
            <div 
              key={widget.id} 
              className="bg-white rounded-2xl shadow-sm border border-surface-200 p-6 sm:col-span-2 lg:col-span-2 h-[400px] flex flex-col hover:shadow-md transition-shadow animate-slide-up"
              style={{ animationDelay }}
            >
              <div className="flex items-center justify-between mb-6">
                <dt className="text-base font-bold text-surface-800 font-outfit">{widget.title}</dt>
                <span className="p-1.5 bg-surface-100 rounded-lg text-xs text-surface-500 font-medium">Monthly</span>
              </div>
              <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={widget.data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorBrand" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.9}/>
                        <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.4}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13, fontWeight: 500}} dy={15} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <RechartsTooltip content={<CustomTooltip />} cursor={{fill: '#f8fafc'}} />
                    <Bar dataKey="value" fill="url(#colorBrand)" radius={[6, 6, 0, 0]} barSize={45} className="hover:opacity-80 transition-opacity" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          );
        }

        if (widget.type === 'pie') {
          return (
            <div 
              key={widget.id} 
              className="bg-white rounded-2xl shadow-sm border border-surface-200 p-6 sm:col-span-2 lg:col-span-2 h-[400px] flex flex-col hover:shadow-md transition-shadow animate-slide-up"
              style={{ animationDelay }}
            >
              <div className="flex items-center justify-between mb-2">
                <dt className="text-base font-bold text-surface-800 font-outfit">{widget.title}</dt>
              </div>
              <div className="flex-1 w-full min-h-0 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={widget.data}
                      cx="50%"
                      cy="50%"
                      innerRadius={85}
                      outerRadius={120}
                      paddingAngle={4}
                      dataKey="value"
                      stroke="none"
                      cornerRadius={6}
                    >
                      {widget.data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="hover:opacity-80 transition-opacity outline-none" />
                      ))}
                    </Pie>
                    <RechartsTooltip content={<CustomTooltip />} />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '13px', paddingTop: '20px', fontWeight: 500, color: '#475569' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
