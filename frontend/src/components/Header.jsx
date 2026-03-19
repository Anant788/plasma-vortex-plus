import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header({ navLinks = [], onToggleSidebar }) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const displayLinks = navLinks.length ? navLinks : [
    { label: 'Dashboard', route: '/' },
    { label: 'Analytics', route: '/analytics' },
    { label: 'Transactions', route: '/transactions' },
    { label: 'Accounts', route: '/accounts' },
    { label: 'Cards', route: '/cards' },
    { label: 'Payments', route: '/payments' },
    { label: 'Investments', route: '/investments' },
    { label: 'Settings', route: '/settings' }
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-50 bg-[#050506]/80 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_24px_rgba(94,106,210,0.16)]"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-4">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={onToggleSidebar}
              className="lg:hidden p-2 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors duration-300"
              aria-label="Toggle sidebar"
            >
              <Icon name="Menu" className="w-6 h-6 text-white" />
            </motion.button>
            <Link
              to="/"
              className="text-2xl font-bold tracking-tight text-white font-['Inter']"
            >
              fintech-dashboard-base
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-2">
            {displayLinks.map((link, idx) => (
              <motion.div
                key={link.route}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
              >
                <Link
                  to={link.route}
                  className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-2xl transition-all duration-300"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="relative p-2 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors duration-300"
              aria-label="Notifications"
            >
              <Icon name="Bell" className="w-5 h-5 text-white" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#5E6AD2] rounded-full" />
            </motion.button>

            <div className="relative">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors duration-300"
              >
                <img
                  src="https://placehold.co/40x40/e2e8f0/64748b?text=User"
                  alt="User avatar"
                  className="w-10 h-10 rounded-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/40x40/e2e8f0/64748b?text=User';
                  }}
                />
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold text-white">John Doe</p>
                  <p className="text-xs text-gray-400">john@example.com</p>
                </div>
                <Icon
                  name={isUserMenuOpen ? "ChevronUp" : "ChevronDown"}
                  className="w-4 h-4 text-gray-400"
                />
              </motion.button>

              <AnimatePresence>
                {isUserMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-56 bg-[#1A1B23] border border-white/10 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.48)] backdrop-blur-xl overflow-hidden"
                  >
                    <div className="p-2">
                      <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300">
                        <Icon name="User" className="w-4 h-4" />
                        Profile
                      </button>
                      <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300">
                        <Icon name="Settings" className="w-4 h-4" />
                        Settings
                      </button>
                      <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300">
                        <Icon name="CreditCard" className="w-4 h-4" />
                        Billing
                      </button>
                      <hr className="my-2 border-white/10" />
                      <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all duration-300">
                        <Icon name="LogOut" className="w-4 h-4" />
                        Sign out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}