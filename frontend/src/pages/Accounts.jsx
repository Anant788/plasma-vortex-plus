import { lazy, Suspense, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import AccountCard from '../components/AccountCard';
import AccountDetails from '../components/AccountDetails';
import Footer from '../components/Footer';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  companyName: () => faker.company?.name?.() || 'Acme Bank',
  amount: () => parseFloat(faker.finance?.amount?.({ min: 1000, max: 50000, dec: 2 }) || '10000.00'),
  currencyCode: () => faker.finance?.currencyCode?.() || 'USD',
  accountNumber: () => faker.finance?.accountNumber?.() || '1234567890',
  routingNumber: () => faker.finance?.routingNumber?.() || '021000021',
  iban: () => faker.finance?.iban?.() || 'GB82WEST12345698765432',
  bic: () => faker.finance?.bic?.() || 'ABCDUS33',
  interestRate: () => parseFloat(faker.finance?.amount?.({ min: 0.1, max: 5, dec: 2 }) || '2.50'),
  accountType: () => faker.helpers?.arrayElement?.(['checking','savings','credit','investment']) || 'checking',
  status: () => faker.helpers?.arrayElement?.(['active','pending']) || 'active',
  recentDate: () => faker.date?.recent?.({ days: 30 })?.toISOString?.() || new Date().toISOString(),
  amount: () => faker.finance?.amount?.({ min: -1000, max: 5000, dec: 2 }) || '100.00',
  description: () => faker.finance?.transactionDescription?.() || 'Transaction'
};

const generateMockAccounts = () => [
  { id: fake.uuid(), name: `${fake.companyName()} Checking`, type: 'checking', balance: fake.amount(), currency: fake.currencyCode(), accountNumber: fake.accountNumber(), routingNumber: fake.routingNumber(), iban: fake.iban(), bic: fake.bic(), interestRate: '0.00', status: 'active' },
  { id: fake.uuid(), name: `${fake.companyName()} Savings`, type: 'savings', balance: fake.amount(), currency: fake.currencyCode(), accountNumber: fake.accountNumber(), routingNumber: fake.routingNumber(), iban: fake.iban(), bic: fake.bic(), interestRate: fake.interestRate(), status: 'active' },
  { id: fake.uuid(), name: `${fake.companyName()} Credit`, type: 'credit', balance: -fake.amount(), currency: fake.currencyCode(), accountNumber: fake.accountNumber(), routingNumber: fake.routingNumber(), iban: fake.iban(), bic: fake.bic(), interestRate: '18.99', status: 'active' },
  { id: fake.uuid(), name: `${fake.companyName()} Investment`, type: 'investment', balance: fake.amount(), currency: fake.currencyCode(), accountNumber: fake.accountNumber(), routingNumber: fake.routingNumber(), iban: fake.iban(), bic: fake.bic(), interestRate: fake.interestRate(), status: 'active' }
];

const generateMockTransactions = (accountId) => Array.from({ length: 8 }, () => ({
  id: fake.uuid(),
  accountId,
  date: fake.recentDate(),
  amount: fake.amount(),
  description: fake.description(),
  type: faker.helpers?.arrayElement?.(['payment','transfer','deposit','withdrawal']) || 'payment',
  status: faker.helpers?.arrayElement?.(['completed','pending']) || 'completed',
  reference: fake.description()
}));

function Accounts() {
  const [accounts] = useState(() => generateMockAccounts());
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleAccountClick = (account) => {
    const transactions = generateMockTransactions(account.id);
    setSelectedAccount({ ...account, transactions });
  };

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
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Accounts</h1>
            <p className="text-gray-400">Manage all your financial accounts in one place</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8 flex justify-between items-center"
          >
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 bg-white/10 text-white/70 text-sm rounded-full">
                {accounts.length} accounts
              </span>
              <span className="px-3 py-1 bg-green-500/10 text-green-400 text-sm rounded-full">
                {accounts.filter(a => a.status === 'active').length} active
              </span>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-4 py-2 bg-indigo-500 text-white rounded-2xl hover:bg-indigo-600 transition-colors duration-300 flex items-center gap-2"
            >
              <Icons.Plus className="w-4 h-4" />
              Add Account
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {accounts.map((account, index) => (
              <motion.div
                key={account.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <AccountCard
                  accountName={account.name}
                  type={account.type}
                  balance={account.balance}
                  currency={account.currency}
                  onClick={() => handleAccountClick(account)}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>

      <AnimatePresence>
        {selectedAccount && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedAccount(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <AccountDetails account={selectedAccount} transactions={selectedAccount.transactions} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Suspense fallback={<div className="flex justify-center p-8">Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default Accounts;