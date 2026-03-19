import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function MetricCard({ label, value, change, icon, trend }) {
  const isPositive = trend === 'up';
  const trendColor = isPositive ? 'text-green-400' : 'text-red-400';
  const trendBg = isPositive ? 'bg-green-400/10' : 'bg-red-400/10';
  const trendIcon = isPositive ? 'TrendingUp' : 'TrendingDown';

  return (
    <div className="bg-[#1A1B23]/60 backdrop-blur-xl rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(94,106,210,0.12)] border border-white/5 hover:border-white/10 transition-all duration-300 hover:shadow-[0_12px_40px_0_rgba(94,106,210,0.2)] hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-[#5E6AD2]/20 border border-[#5E6AD2]/30">
            <Icon name={icon} className="w-5 h-5 text-[#5E6AD2]" />
          </div>
          <span className="text-gray-400 text-sm font-medium">{label}</span>
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${trendBg}`}>
          <Icon name={trendIcon} className={`w-3 h-3 ${trendColor}`} />
          <span className={`text-xs font-semibold ${trendColor}`}>{change}</span>
        </div>
      </div>
      <div className="text-white">
        <div className="text-3xl md:text-4xl font-bold tracking-tight">{value}</div>
      </div>
    </div>
  );
}