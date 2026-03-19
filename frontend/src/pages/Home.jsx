import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import MetricCard from '../components/MetricCard';
import AccountCard from '../components/AccountCard';
import QuickActions from '../components/QuickActions';
import TransactionTable from '../components/TransactionTable';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  companyName: () => faker.company?.name?.() || 'Acme Inc',
  amount: () => parseFloat(faker.finance?.amount?.({ min: 100, max: 25000, dec: 2 }) || '1000.00'),
  recentDate: () => faker.date?.recent?.({ days: 30 })?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
  sentence: () => faker.lorem?.sentence?.() || 'Transaction description',
  fullName: () => faker.person?.fullName?.() || 'John Doe'
};

const Footer = lazy(() => import('../components/Footer'));

const generateAccounts = () => [
  { id: fake.uuid(), name: 'Main Checking', type: 'checking', balance: fake.amount(), currency: '$' },
  { id: fake.uuid(), name: 'High Yield Savings', type: 'savings', balance: fake.amount(), currency: '$' },
  { id: fake.uuid(), name: 'Investment Portfolio', type: 'investment', balance: fake.amount(), currency: '$' },
  { id: fake.uuid(), name: 'Travel Rewards Card', type: 'credit', balance: -fake.int({ min: 500, max: 3000 }), currency: '$' }
];

const generateTransactions = () => {
  const types = ['payment', 'transfer', 'deposit', 'withdrawal', 'refund'];
  const statuses = ['completed', 'pending', 'failed'];
  return Array.from({ length: 12 }, () => ({
    id: fake.uuid(),
    date: fake.recentDate(),
    amount: fake.amount() * (Math.random() > 0.6 ? 1 : -1),
    category: fake.companyName(),
    merchant: fake.companyName(),
    status: statuses[fake.int({ min: 0, max: statuses.length - 1 })],
    description: fake.sentence(),
    reference: fake.uuid().slice(0, 8),
    type: types[fake.int({ min: 0, max: types.length - 1 })]
  }));
};

const Home = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [accounts] = useState(() => generateAccounts());
  const [transactions] = useState(() => generateTransactions());

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
  const monthlyIncome = fake.amount();
  const monthlyExpenses = fake.amount();
  const budgetUsed = fake.int({ min: 60, max: 95 });

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <Sidebar isCollapsed={sidebarCollapsed} />
      
      <main className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-72'}`}>
        <div className="container mx-auto px-4 md:px-6 py-8">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Dashboard Overview</h1>
            <p className="text-gray-400">Your financial snapshot at a glance</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            <MetricCard label="Total Balance" value={`$${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}`} change="+2.4%" icon="Wallet" trend="up" />
            <MetricCard label="Monthly Income" value={`$${monthlyIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}`} change="+5.1%" icon="TrendingUp" trend="up" />
            <MetricCard label="Monthly Expenses" value={`$${monthlyExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}`} change="+1.2%" icon="Receipt" trend="up" />
            <MetricCard label="Budget Used" value={`${budgetUsed}%`} change="-3.8%" icon="Target" trend="down" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <div className="bg-[#1A1B23]/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(94,106,210,0.12)]">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-white">Your Accounts</h2>
                  <button className="text-indigo-400 hover:text-indigo-300 text-sm font-medium">View All</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {accounts.map((account, index) => (
                    <motion.div
                      key={account.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 * index }}
                    >
                      <AccountCard {...account} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="bg-[#1A1B23]/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(94,106,210,0.12)]">
                <h2 className="text-xl font-semibold text-white mb-6">Quick Actions</h2>
                <QuickActions />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="bg-[#1A1B23]/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(94,106,210,0.12)]">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">Recent Transactions</h2>
                <button className="text-indigo-400 hover:text-indigo-300 text-sm font-medium">View All</button>
              </div>
              <TransactionTable transactions={transactions} />
            </div>
          </motion.div>
        </div>
      </main>

      <Suspense fallback={<div className="flex justify-center p-8">Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Home;