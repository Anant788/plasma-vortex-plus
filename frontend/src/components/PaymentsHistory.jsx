import React, { useState, useMemo } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  companyName: () => faker.company?.name?.() || 'Acme Inc',
  amount: () => parseFloat(faker.finance?.amount?.() || '100.00'),
  recentDate: () => faker.date?.recent?.({ days: 30 })?.toISOString?.() || new Date().toISOString(),
  futureDate: () => faker.date?.future?.({ days: 30 })?.toISOString?.() || new Date().toISOString(),
  sentence: () => faker.lorem?.sentence?.() || 'Payment description',
  int: (options = { min: 1, max: 1000 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 1000),
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const statusConfig = {
  completed: { icon: 'CheckCircle', color: 'text-green-400', bg: 'bg-green-400/10' },
  pending: { icon: 'Clock', color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  failed: { icon: 'XCircle', color: 'text-red-400', bg: 'bg-red-400/10' },
  scheduled: { icon: 'Calendar', color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
};

const generateMockPayments = (count = 20) => {
  const statuses = ['completed', 'pending', 'failed', 'scheduled'];
  const types = ['transfer', 'bill', 'subscription', 'purchase'];
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    recipient: fake.fullName(),
    company: fake.companyName(),
    amount: fake.amount(),
    status: statuses[fake.int({ min: 0, max: statuses.length - 1 })],
    type: types[fake.int({ min: 0, max: types.length - 1 })],
    description: fake.sentence(),
    date: Math.random() > 0.7 ? fake.futureDate() : fake.recentDate(),
  }));
};

export default function PaymentsHistory({ payments: propPayments }) {
  const [internalPayments] = useState(() => generateMockPayments(20));
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('date-desc');
  const [view, setView] = useState('table');

  const payments = propPayments || internalPayments;

  const filteredPayments = useMemo(() => {
    let filtered = filter === 'all' ? payments : payments.filter(p => p.status === filter);
    
    const [key, order] = sort.split('-');
    filtered.sort((a, b) => {
      if (key === 'date') {
        const diff = new Date(a.date) - new Date(b.date);
        return order === 'asc' ? diff : -diff;
      }
      if (key === 'amount') {
        return order === 'asc' ? a.amount - b.amount : b.amount - a.amount;
      }
      return 0;
    });
    
    return filtered;
  }, [payments, filter, sort]);

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <div className="container mx-auto px-4 md:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Payments History</h1>
          <p className="text-gray-400">Track all your past and scheduled payments</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 flex flex-wrap gap-4 items-center justify-between"
        >
          <div className="flex gap-2">
            {['all', 'completed', 'pending', 'failed', 'scheduled'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300 ${
                  filter === status
                    ? 'bg-[#5E6AD2] text-white shadow-lg shadow-[#5E6AD2]/30'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>

          <div className="flex gap-4">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-2xl px-4 py-2 text-sm text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5E6AD2]"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="amount-desc">Highest Amount</option>
              <option value="amount-asc">Lowest Amount</option>
            </select>

            <div className="flex bg-white/5 rounded-2xl p-1">
              <button
                onClick={() => setView('table')}
                className={`px-3 py-1 rounded-xl text-sm transition-all ${
                  view === 'table' ? 'bg-[#5E6AD2] text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon name="List" className="w-4 h-4" />
              </button>
              <button
                onClick={() => setView('timeline')}
                className={`px-3 py-1 rounded-xl text-sm transition-all ${
                  view === 'timeline' ? 'bg-[#5E6AD2] text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon name="Clock" className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {view === 'table' ? (
            <motion.div
              key="table"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-white/5 backdrop-blur-xl rounded-2xl shadow-2xl shadow-black/30 overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white/5">
                    <tr>
                      {['Recipient', 'Description', 'Amount', 'Status', 'Date'].map((header) => (
                        <th key={header} className="px-6 py-4 text-left text-sm font-medium text-gray-300">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {filteredPayments.map((payment, index) => {
                      const config = statusConfig[payment.status];
                      return (
                        <motion.tr
                          key={payment.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="hover:bg-white/5 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <div>
                              <div className="font-medium">{payment.recipient}</div>
                              <div className="text-sm text-gray-400">{payment.company}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-300">{payment.description}</td>
                          <td className="px-6 py-4 font-medium">${payment.amount.toFixed(2)}</td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.color}`}>
                              <Icon name={config.icon} className="w-3 h-3" />
                              {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-400">
                            {format(new Date(payment.date), 'MMM dd, yyyy')}
                          </td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              {filteredPayments.map((payment, index) => {
                const config = statusConfig[payment.status];
                return (
                  <motion.div
                    key={payment.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="bg-white/5 backdrop-blur-xl rounded-2xl shadow-lg shadow-black/30 p-6 flex items-center gap-4"
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${config.bg}`}>
                      <Icon name={config.icon} className={`w-6 h-6 ${config.color}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold">{payment.recipient}</h3>
                        <span className="text-lg font-bold">${payment.amount.toFixed(2)}</span>
                      </div>
                      <p className="text-sm text-gray-400 mb-2">{payment.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>{payment.company}</span>
                        <span>•</span>
                        <span>{format(new Date(payment.date), 'MMM dd, yyyy')}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}