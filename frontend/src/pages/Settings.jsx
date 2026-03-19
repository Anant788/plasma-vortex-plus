import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import UserProfileSettings from '../components/UserProfileSettings';
import NotificationPreferences from '../components/NotificationPreferences';
import SecuritySettings from '../components/SecuritySettings';
import { faker } from '@faker-js/faker';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  phone: () => faker.phone?.number?.() || '+1 000 000 0000',
  avatar: () => 'https://placehold.co/150x150/e2e8f0/64748b?text=User',
  boolean: () => faker.datatype?.boolean?.() || false,
};

const generateMockSettings = () => ({
  profile: {
    name: fake.fullName(),
    email: fake.email(),
    phone: fake.phone(),
    avatar: fake.avatar(),
    bio: faker.lorem?.sentence?.() || 'Passionate about finance and technology.',
  },
  notifications: {
    email: fake.boolean(),
    sms: fake.boolean(),
    push: fake.boolean(),
  },
  security: {
    mfaEnabled: fake.boolean(),
  },
});

function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [settings, setSettings] = useState(() => generateMockSettings());

  const handleProfileUpdate = (profile) => {
    setSettings((prev) => ({ ...prev, profile }));
  };

  const handleNotificationUpdate = (notifications) => {
    setSettings((prev) => ({ ...prev, notifications }));
  };

  const handleSecurityUpdate = (security) => {
    setSettings((prev) => ({ ...prev, security }));
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: 'User' },
    { id: 'notifications', label: 'Notifications', icon: 'Bell' },
    { id: 'security', label: 'Security', icon: 'Shield' },
  ];

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header />
      <Sidebar />
      <main className="lg:ml-72 pt-20">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-8">Settings</h1>

            <div className="flex flex-wrap gap-2 mb-8">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-2xl transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Icon name={tab.icon} className="w-4 h-4" />
                  <span>{tab.label}</span>
                </motion.button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <UserProfileSettings profile={settings.profile} onUpdate={handleProfileUpdate} />
                </motion.div>
              )}

              {activeTab === 'notifications' && (
                <motion.div
                  key="notifications"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <NotificationPreferences
                    notifications={settings.notifications}
                    onChange={handleNotificationUpdate}
                  />
                </motion.div>
              )}

              {activeTab === 'security' && (
                <motion.div
                  key="security"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <SecuritySettings
                    security={settings.security}
                    onToggleMFA={(mfa) => handleSecurityUpdate({ mfaEnabled: mfa })}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>
      <Suspense fallback={<div className="h-20" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default Settings;