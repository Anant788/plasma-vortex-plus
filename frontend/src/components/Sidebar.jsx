import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const navSections = [
  {
    label: 'Overview',
    links: [
      { label: 'Dashboard', route: '/', icon: 'LayoutDashboard' },
      { label: 'Analytics', route: '/analytics', icon: 'BarChart3' },
    ],
  },
  {
    label: 'Finance',
    links: [
      { label: 'Transactions', route: '/transactions', icon: 'Receipt' },
      { label: 'Accounts', route: '/accounts', icon: 'Wallet' },
      { label: 'Cards', route: '/cards', icon: 'CreditCard' },
      { label: 'Payments', route: '/payments', icon: 'Send' },
      { label: 'Investments', route: '/investments', icon: 'TrendingUp' },
    ],
  },
  {
    label: 'System',
    links: [{ label: 'Settings', route: '/settings', icon: 'Settings' }],
  },
];

export default function Sidebar({ activePage, isCollapsed, onNavigate }) {
  return (
    <motion.aside
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className={`fixed left-0 top-0 h-full bg-[#050506]/80 backdrop-blur-xl border-r border-white/10 flex flex-col z-50 ${
        isCollapsed ? 'w-20' : 'w-72'
      }`}
    >
      <div className="flex items-center gap-3 px-6 py-8">
        <div className="w-10 h-10 bg-indigo-500/20 rounded-2xl flex items-center justify-center">
          <Icon name="Sparkles" className="w-5 h-5 text-indigo-400" />
        </div>
        {!isCollapsed && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl font-semibold text-white tracking-tight"
          >
            fintech-dashboard-base
          </motion.span>
        )}
      </div>

      <nav className="flex-1 px-4 space-y-8">
        {navSections.map((section, idx) => (
          <motion.div
            key={section.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * idx }}
          >
            {!isCollapsed && (
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3 px-2">
                {section.label}
              </p>
            )}
            <ul className="space-y-2">
              {section.links.map((link) => (
                <li key={link.route}>
                  <NavLink
                    to={link.route}
                    onClick={() => onNavigate && onNavigate(link.route)}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm font-medium transition-all duration-300 ${
                        isActive
                          ? 'bg-indigo-500/20 text-indigo-300 shadow-[0_0_12px_0_rgba(94,106,210,0.4)]'
                          : 'text-gray-300 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    <Icon
                      name={link.icon}
                      className="w-5 h-5 flex-shrink-0"
                    />
                    {!isCollapsed && (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        {link.label}
                      </motion.span>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </nav>

      <div className="p-4">
        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl overflow-hidden">
              <img
                src="https://placehold.co/40x40/e2e8f0/64748b?text=U"
                alt="User"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/40x40/e2e8f0/64748b?text=U';
                }}
              />
            </div>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex-1"
              >
                <p className="text-sm font-semibold text-white">Alex Morgan</p>
                <p className="text-xs text-gray-400">Premium User</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.aside>
  );
}