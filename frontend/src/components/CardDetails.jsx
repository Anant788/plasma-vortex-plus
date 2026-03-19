import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function CardDetails({ card, activity, onFreezeToggle }) {
  const maskedNumber = `•••• •••• •••• ${card?.lastFour || '0000'}`;
  const statusColor = card?.isFrozen ? 'text-red-400' : 'text-green-400';
  const statusText = card?.isFrozen ? 'Frozen' : 'Active';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-[#1A1B23]/60 backdrop-blur-xl rounded-2xl shadow-[0_8px_32px_rgba(94,106,210,0.12)] border border-white/10 p-8 text-white"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">{card?.name || 'Card Details'}</h2>
          <p className={`text-sm ${statusColor} mt-1`}>{statusText}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400">{card?.type || 'Credit'}</span>
          <div className="w-12 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-[#050506]/40 rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Card Information</h3>
              <Icon name="CreditCard" className="w-5 h-5 text-indigo-400" />
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-gray-400">Card Number</label>
                <p className="text-lg font-mono tracking-wider">{maskedNumber}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-400">Expiry</label>
                  <p className="font-mono">{card?.expiry || '12/25'}</p>
                </div>
                <div>
                  <label className="text-xs text-gray-400">CVV</label>
                  <p className="font-mono">•••</p>
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-400">Cardholder</label>
                <p className="font-medium">{card?.holder || 'John Doe'}</p>
              </div>
            </div>
          </div>

          <div className="bg-[#050506]/40 rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Limits</h3>
              <Icon name="Shield" className="w-5 h-5 text-indigo-400" />
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Daily Limit</span>
                  <span>${card?.dailyLimit || 5000}</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500"
                    style={{ width: `${Math.min((card?.dailyUsed || 0) / (card?.dailyLimit || 5000) * 100, 100)}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Monthly Limit</span>
                  <span>${card?.monthlyLimit || 15000}</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500"
                    style={{ width: `${Math.min((card?.monthlyUsed || 0) / (card?.monthlyLimit || 15000) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onFreezeToggle}
            className={`w-full py-3 px-6 rounded-2xl font-semibold transition-all duration-300 ${
              card?.isFrozen
                ? 'bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30'
                : 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Icon name={card?.isFrozen ? 'Unlock' : 'Lock'} className="w-5 h-5" />
              {card?.isFrozen ? 'Unfreeze Card' : 'Freeze Card'}
            </div>
          </motion.button>
        </div>

        <div className="space-y-6">
          <div className="bg-[#050506]/40 rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Activity</h3>
              <Icon name="Activity" className="w-5 h-5 text-indigo-400" />
            </div>
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
              {activity?.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/10"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    item.type === 'purchase' ? 'bg-indigo-500/20' : 
                    item.type === 'refund' ? 'bg-green-500/20' : 'bg-red-500/20'
                  }`}>
                    <Icon 
                      name={
                        item.type === 'purchase' ? 'ShoppingCart' :
                        item.type === 'refund' ? 'RotateCcw' : 'AlertTriangle'
                      }
                      className={`w-5 h-5 ${
                        item.type === 'purchase' ? 'text-indigo-400' :
                        item.type === 'refund' ? 'text-green-400' : 'text-red-400'
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-medium truncate">{item.merchant}</p>
                        <p className="text-sm text-gray-400">{item.date}</p>
                      </div>
                      <span className={`font-semibold whitespace-nowrap ${
                        item.type === 'refund' ? 'text-green-400' : 'text-white'
                      }`}>
                        {item.type === 'refund' ? '+' : '-'}${item.amount}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-[#050506]/40 rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Quick Actions</h3>
              <Icon name="Zap" className="w-5 h-5 text-indigo-400" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Set PIN', icon: 'Key' },
                { label: 'Report Lost', icon: 'AlertTriangle' },
                { label: 'Increase Limit', icon: 'TrendingUp' },
                { label: 'Card Settings', icon: 'Settings' }
              ].map((action) => (
                <motion.button
                  key={action.label}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300 flex flex-col items-center gap-2"
                >
                  <Icon name={action.icon} className="w-5 h-5 text-indigo-400" />
                  <span className="text-sm font-medium">{action.label}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}