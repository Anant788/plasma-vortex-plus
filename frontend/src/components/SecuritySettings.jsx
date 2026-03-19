import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function SecuritySettings({ security, onToggleMFA }) {
  const [showReset, setShowReset] = useState(false);

  const handleResetClick = () => {
    setShowReset(true);
    setTimeout(() => setShowReset(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-[#1A1B23]/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-[0_8px_32px_0_rgba(94,106,210,0.2)]"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white">Security Settings</h3>
        <Icon name="Shield" className="w-6 h-6 text-[#5E6AD2]" />
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between py-4 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 flex items-center justify-center bg-[#5E6AD2]/20 rounded-2xl">
              <Icon name="Smartphone" className="w-5 h-5 text-[#5E6AD2]" />
            </div>
            <div>
              <p className="text-white font-medium">Multi-Factor Authentication</p>
              <p className="text-gray-400 text-sm">Secure your account with 2FA</p>
            </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onToggleMFA}
            className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${security.mfaEnabled ? 'bg-[#5E6AD2]' : 'bg-gray-600'}`}
          >
            <motion.div
              layout
              className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-md`}
            />
          </motion.button>
        </div>

        <div className="flex items-center justify-between py-4 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 flex items-center justify-center bg-green-500/20 rounded-2xl">
              <Icon name="Lock" className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-white font-medium">Password</p>
              <p className="text-gray-400 text-sm">Last changed 30 days ago</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleResetClick}
            className="px-4 py-2 bg-white/10 text-white rounded-2xl border border-white/10 hover:bg-white/20 transition-all duration-300"
          >
            {showReset ? 'Check Email' : 'Reset'}
          </motion.button>
        </div>

        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 flex items-center justify-center bg-yellow-500/20 rounded-2xl">
              <Icon name="Key" className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <p className="text-white font-medium">Recovery Codes</p>
              <p className="text-gray-400 text-sm">Backup access codes</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 bg-white/10 text-white rounded-2xl border border-white/10 hover:bg-white/20 transition-all duration-300"
          >
            View
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}