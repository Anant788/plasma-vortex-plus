import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function CardList({ cards = [], onFreeze, onSelect }) {
  const handleFreezeToggle = (id, frozen) => {
    onFreeze?.(id, !frozen);
  };

  const handleSelect = (card) => {
    onSelect?.(card);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((card, idx) => (
        <motion.div
          key={card.id}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: idx * 0.1 }}
          className="bg-[rgba(255,255,255,0.08)] backdrop-blur-2xl rounded-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-6 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-md flex items-center justify-center">
                <Icon name="CreditCard" className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm">{card.type}</div>
                <div className="text-gray-400 text-xs">{card.network}</div>
              </div>
            </div>
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${card.status === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
              {card.status}
            </div>
          </div>

          <div className="mt-2">
            <div className="text-gray-300 text-xs mb-1">Card Number</div>
            <div className="text-white font-mono text-lg tracking-wider">{card.maskedNumber}</div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-2">
            <div>
              <div className="text-gray-400 text-xs">Holder</div>
              <div className="text-white text-sm">{card.holderName}</div>
            </div>
            <div>
              <div className="text-gray-400 text-xs">Expires</div>
              <div className="text-white text-sm">{card.expiry}</div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-white/10">
            <div className="flex items-center justify-between text-sm">
              <div className="text-gray-400">Spent this month</div>
              <div className="text-white font-semibold">${card.spentThisMonth.toFixed(2)}</div>
            </div>
            <div className="mt-2 w-full bg-white/10 rounded-full h-2">
              <div
                className="bg-indigo-500 h-2 rounded-full"
                style={{ width: `${Math.min((card.spentThisMonth / card.limit) * 100, 100)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-gray-400 mt-1">
              <span>${card.spentThisMonth.toFixed(2)}</span>
              <span>${card.limit.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelect(card)}
              className="flex-1 bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300"
            >
              View Activity
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => handleFreezeToggle(card.id, card.frozen)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                card.frozen
                  ? 'bg-green-500/20 hover:bg-green-500/30 text-green-300'
                  : 'bg-red-500/20 hover:bg-red-500/30 text-red-300'
              }`}
            >
              {card.frozen ? 'Unfreeze' : 'Freeze'}
            </motion.button>
          </div>

          {card.frozen && (
            <div className="mt-2 text-xs text-red-300 bg-red-500/10 px-3 py-2 rounded-lg">
              Card is currently frozen. Transactions are blocked.
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}