import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function AccountCard({ accountName, type, balance, currency, onClick }) {
  const isPositive = balance >= 0;
  const typeIcons = {
    checking: 'CreditCard',
    savings: 'PiggyBank',
    investment: 'TrendingUp',
    credit: 'Wallet',
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-[rgba(255,255,255,0.08)] backdrop-blur-xl border border-white/10 rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:bg-[rgba(255,255,255,0.12)] hover:shadow-[0_12px_40px_rgba(94,106,210,0.25)]"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/10 rounded-2xl flex items-center justify-center">
            <Icon name={typeIcons[type] || 'DollarSign'} className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-white font-semibold text-base">{accountName}</h3>
            <p className="text-gray-400 text-sm capitalize">{type}</p>
          </div>
        </div>
        <Icon name="ChevronRight" className="w-5 h-5 text-gray-500" />
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold text-white">
          {currency}{Math.abs(balance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </span>
        {isPositive ? (
          <span className="text-green-400 text-sm">+0.00%</span>
        ) : (
          <span className="text-red-400 text-sm">-0.00%</span>
        )}
      </div>
    </motion.div>
  );
}