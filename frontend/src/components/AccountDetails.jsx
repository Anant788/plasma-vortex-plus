import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { format } from 'date-fns';
import { faker } from '@faker-js/faker';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  amount: () => faker.finance?.amount?.({ min: -5000, max: 5000, dec: 2 }) || '100.00',
  currencyCode: () => faker.finance?.currencyCode?.() || 'USD',
  description: () => faker.finance?.transactionDescription?.() || 'Transaction',
  date: () => faker.date.recent({ days: 30 }).toISOString(),
  accountName: () => faker.company.name() + ' Account' || 'Account',
  accountNumber: () => faker.finance.accountNumber() || '1234567890',
  routingNumber: () => faker.finance.routingNumber() || '021000021',
  iban: () => faker.finance.iban() || 'GB82WEST12345698765432',
  bic: () => faker.finance.bic() || 'ABCDUS33',
  currency: () => faker.finance.currency() || 'USD',
  balance: () => faker.finance.amount({ min: 1000, max: 50000, dec: 2 }) || '10000.00',
  interestRate: () => faker.finance.amount({ min: 0.1, max: 5, dec: 2 }) || '2.50',
  accountType: () => faker.helpers.arrayElement(['checking', 'savings', 'credit', 'investment']) || 'checking',
  status: () => faker.helpers.arrayElement(['active', 'pending', 'suspended']) || 'active',
  avatar: () => 'https://placehold.co/150x150/e2e8f0/64748b?text=User'
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function AccountDetails({ account, transactions }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [showAllTransactions, setShowAllTransactions] = useState(false);

  const displayTransactions = showAllTransactions ? transactions : transactions?.slice(0, 5) || [];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-400/10';
      case 'pending': return 'text-yellow-400 bg-yellow-400/10';
      case 'suspended': return 'text-red-400 bg-red-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const formatCurrency = (amount) => {
    const num = parseFloat(amount);
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: account?.currency || 'USD'
    }).format(num);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="bg-[#1A1B23]/80 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl shadow-[#5E6AD2]/10">
        <div className="p-8 border-b border-white/10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20"
              >
                <Icon name="Wallet" className="w-8 h-8 text-white" />
              </motion.div>
              <div>
                <h2 className="text-2xl font-semibold text-white">{account?.name || 'Account Details'}</h2>
                <p className="text-gray-400">{account?.type?.charAt(0).toUpperCase() + account?.type?.slice(1)} Account</p>
              </div>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(account?.status)}`}>
              {account?.status?.toUpperCase()}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 rounded-xl p-4 border border-white/10"
            >
              <div className="flex items-center gap-3 mb-2">
                <Icon name="DollarSign" className="w-5 h-5 text-green-400" />
                <span className="text-gray-300 text-sm">Current Balance</span>
              </div>
              <p className="text-3xl font-bold text-white">{formatCurrency(account?.balance || '0')}</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 rounded-xl p-4 border border-white/10"
            >
              <div className="flex items-center gap-3 mb-2">
                <Icon name="TrendingUp" className="w-5 h-5 text-indigo-400" />
                <span className="text-gray-300 text-sm">Interest Rate</span>
              </div>
              <p className="text-3xl font-bold text-white">{account?.interestRate || '0'}%</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 rounded-xl p-4 border border-white/10"
            >
              <div className="flex items-center gap-3 mb-2">
                <Icon name="CreditCard" className="w-5 h-5 text-purple-400" />
                <span className="text-gray-300 text-sm">Account Number</span>
              </div>
              <p className="text-lg font-mono text-white">•••• {account?.accountNumber?.slice(-4) || '0000'}</p>
            </motion.div>
          </div>
        </div>

        <div className="p-8">
          <div className="flex gap-6 mb-8 border-b border-white/10">
            {['overview', 'transactions', 'details'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 px-2 font-medium capitalize transition-all duration-300 relative ${
                  activeTab === tab
                    ? 'text-indigo-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-400"
                  />
                )}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4">Account Information</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Account Type</span>
                      <span className="text-white capitalize">{account?.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Currency</span>
                      <span className="text-white">{account?.currency}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Opened Date</span>
                      <span className="text-white">{account?.openedDate ? format(new Date(account.openedDate), 'MMM dd, yyyy') : 'N/A'}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4">Contact Information</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Email</span>
                      <span className="text-white">{account?.email || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Phone</span>
                      <span className="text-white">{account?.phone || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Address</span>
                      <span className="text-white text-right">{account?.address || 'N/A'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'transactions' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {displayTransactions.length > 0 ? (
                <>
                  <div className="space-y-3">
                    {displayTransactions.map((transaction, index) => (
                      <motion.div
                        key={transaction.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            parseFloat(transaction.amount) >= 0 ? 'bg-green-500/20' : 'bg-red-500/20'
                          }`}>
                            <Icon
                              name={parseFloat(transaction.amount) >= 0 ? 'ArrowUpRight' : 'ArrowDownRight'}
                              className={`w-5 h-5 ${
                                parseFloat(transaction.amount) >= 0 ? 'text-green-400' : 'text-red-400'
                              }`}
                            />
                          </div>
                          <div>
                            <p className="text-white font-medium">{transaction.description}</p>
                            <p className="text-gray-400 text-sm">
                              {format(new Date(transaction.date), 'MMM dd, yyyy • h:mm a')}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`text-lg font-semibold ${
                            parseFloat(transaction.amount) >= 0 ? 'text-green-400' : 'text-red-400'
                          }`}>
                            {parseFloat(transaction.amount) >= 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                          </p>
                          <p className="text-gray-400 text-sm">{transaction.currency}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {transactions.length > 5 && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setShowAllTransactions(!showAllTransactions)}
                      className="w-full py-3 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-400 rounded-xl border border-indigo-500/30 transition-all duration-300 font-medium"
                    >
                      {showAllTransactions ? 'Show Less' : `View All ${transactions.length} Transactions`}
                    </motion.button>
                  )}
                </>
              ) : (
                <div className="text-center py-12">
                  <Icon name="Inbox" className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400">No transactions found</p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'details' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4">Banking Details</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Account Number</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-mono">{account?.accountNumber}</span>
                      <button className="p-1 hover:bg-white/10 rounded transition-colors">
                        <Icon name="Copy" className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Routing Number</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-mono">{account?.routingNumber}</span>
                      <button className="p-1 hover:bg-white/10 rounded transition-colors">
                        <Icon name="Copy" className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">IBAN</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-mono text-sm">{account?.iban}</span>
                      <button className="p-1 hover:bg-white/10 rounded transition-colors">
                        <Icon name="Copy" className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">SWIFT/BIC</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-mono">{account?.bic}</span>
                      <button className="p-1 hover:bg-white/10 rounded transition-colors">
                        <Icon name="Copy" className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4">Security</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Two-Factor Auth</span>
                      <span className="text-green-400">Enabled</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Last Login</span>
                      <span className="text-white">{format(new Date(), 'MMM dd, h:mm a')}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Login Alerts</span>
                      <span className="text-green-400">Active</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4">Limits</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Daily Transfer</span>
                      <span className="text-white">$10,000</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Monthly Transfer</span>
                      <span className="text-white">$50,000</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">ATM Withdrawal</span>
                      <span className="text-white">$1,000/day</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default AccountDetails;