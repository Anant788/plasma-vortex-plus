import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function NotificationPreferences({ notifications = {}, onChange }) {
  const [local, setLocal] = useState({
    email: notifications.email ?? true,
    sms: notifications.sms ?? false,
    push: notifications.push ?? true,
  });

  const handleToggle = (key) => {
    const next = { ...local, [key]: !local[key] };
    setLocal(next);
    onChange?.(next);
  };

  const rows = [
    { key: 'email', label: 'Email Notifications', icon: 'Mail', desc: 'Receive updates via email' },
    { key: 'sms', label: 'SMS Alerts', icon: 'MessageCircle', desc: 'Get critical alerts by text' },
    { key: 'push', label: 'Push Notifications', icon: 'Bell', desc: 'Instant browser notifications' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="bg-[#1A1B23]/60 backdrop-blur-xl rounded-2xl shadow-[0_8px_32px_0_rgba(94,106,210,0.12)] border border-white/10 p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 flex items-center justify-center">
            <Icon name="Settings" className="w-5 h-5 text-indigo-300" />
          </div>
          <h2 className="text-xl md:text-2xl font-semibold text-white">Notification Preferences</h2>
        </div>

        <div className="space-y-4">
          {rows.map(({ key, label, icon, desc }, idx) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                  <Icon name={icon} className="w-5 h-5 text-indigo-300" />
                </div>
                <div>
                  <p className="text-white font-medium">{label}</p>
                  <p className="text-gray-400 text-sm">{desc}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleToggle(key)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-all duration-300 ${
                  local[key] ? 'bg-indigo-500' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                    local[key] ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex justify-end"
        >
          <button
            type="button"
            onClick={() => onChange?.(local)}
            className="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-medium shadow-lg shadow-indigo-900/30 transition-all duration-300"
          >
            Save Preferences
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}