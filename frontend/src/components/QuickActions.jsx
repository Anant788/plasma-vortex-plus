import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const actionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  hover: { scale: 1.02 },
  tap: { scale: 0.98 }
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } }
};

function QuickActions({ actions = [] }) {
  const [activeModal, setActiveModal] = useState(null);

  const defaultActions = [
    { id: 'send', label: 'Send Money', icon: 'Send', color: 'bg-indigo-600/20 text-indigo-400 border-indigo-500/30' },
    { id: 'bill', label: 'Pay Bill', icon: 'CreditCard', color: 'bg-emerald-600/20 text-emerald-400 border-emerald-500/30' },
    { id: 'add', label: 'Add Account', icon: 'PlusCircle', color: 'bg-amber-600/20 text-amber-400 border-amber-500/30' },
    { id: 'transfer', label: 'Transfer', icon: 'ArrowLeftRight', color: 'bg-violet-600/20 text-violet-400 border-violet-500/30' }
  ];

  const displayActions = actions.length > 0 ? actions : defaultActions;

  const handleAction = (actionId) => {
    setActiveModal(actionId);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  return (
    <div className="w-full">
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.1 } }
        }}
      >
        {displayActions.map((action) => (
          <motion.button
            key={action.id}
            onClick={() => handleAction(action.id)}
            className={`relative overflow-hidden group p-6 rounded-2xl border backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 ${action.color}`}
            variants={actionVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <div className="flex flex-col items-center space-y-3">
              <Icon name={action.icon} className="w-8 h-8" />
              <span className="text-sm font-medium tracking-wide">{action.label}</span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence>
        {activeModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={modalVariants}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeModal} />
            <motion.div
              className="relative w-full max-w-md rounded-2xl bg-[#1A1B23]/80 backdrop-blur-xl border border-white/10 p-8 shadow-2xl shadow-indigo-900/20"
              variants={modalVariants}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white capitalize">{activeModal}</h3>
                <button
                  onClick={closeModal}
                  className="p-2 rounded-full hover:bg-white/10 transition-colors"
                >
                  <Icon name="X" className="w-5 h-5 text-gray-400" />
                </button>
              </div>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Amount"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <input
                  type="text"
                  placeholder="Recipient"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={closeModal}
                    className="flex-1 px-4 py-3 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
                  >
                    Cancel
                  </button>
                  <button className="flex-1 px-4 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors">
                    Confirm
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default QuickActions;