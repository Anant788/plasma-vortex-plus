import { useState, lazy, Suspense } from 'react';
import { faker } from '@faker-js/faker';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import TransactionTable from '../components/TransactionTable';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  companyName: () => faker.company?.name?.() || 'Acme Inc',
  amount: () => parseFloat(faker.finance?.amount?.({ min: -500, max: 2000, dec: 2 }) || '100.00'),
  recentDate: () => faker.date?.recent?.({ days: 60 })?.toISOString?.() || new Date().toISOString(),
  sentence: () => faker.lorem?.sentence?.() || 'Transaction description',
  int: (options = { min: 1, max: 1000 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 1000),
};

const Footer = lazy(() => import('../components/Footer'));

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const generateMockTransactions = (count = 50) => {
  const statuses = ['completed', 'pending', 'failed'];
  const types = ['payment', 'transfer', 'deposit', 'withdrawal', 'refund'];
  const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Other'];
  
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    date: fake.recentDate(),
    amount: fake.amount(),
    category: categories[fake.int({ min: 0, max: categories.length - 1 })],
    merchant: fake.companyName(),
    status: statuses[fake.int({ min: 0, max: statuses.length - 1 })],
    description: fake.sentence(),
    type: types[fake.int({ min: 0, max: types.length - 1 })],
    reference: `REF-${fake.int({ min: 10000, max: 99999 })}`,
    account_id: fake.uuid(),
  }));
};

const TransactionModal = ({ transaction, onClose }) => {
  if (!transaction) return null;
  
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-500/10 text-green-400';
      case 'pending': return 'bg-yellow-500/10 text-yellow-400';
      case 'failed': return 'bg-red-500/10 text-red-400';
      default: return 'bg-gray-500/10 text-gray-400';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-[#1A1B23]/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-[#5E6AD2]/20 max-w-2xl w-full max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h3 className="text-xl font-semibold text-white">Transaction Details</h3>
          <button
            onClick={onClose}
            className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-all"
          >
            <Icon name="X" className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-white/60 mb-2">Amount</label>
              <p className={`text-2xl font-bold ${transaction.amount >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {transaction.amount >= 0 ? '+' : ''}{transaction.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
              </p>
            </div>
            
            <div>
              <label className="block text-sm text-white/60 mb-2">Status</label>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(transaction.status)}`}>
                {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
              </span>
            </div>
            
            <div>
              <label className="block text-sm text-white/60 mb-2">Date</label>
              <p className="text-white">{new Date(transaction.date).toLocaleDateString()}</p>
            </div>
            
            <div>
              <label className="block text-sm text-white/60 mb-2">Merchant</label>
              <p className="text-white">{transaction.merchant}</p>
            </div>
            
            <div>
              <label className="block text-sm text-white/60 mb-2">Category</label>
              <p className="text-white">{transaction.category}</p>
            </div>
            
            <div>
              <label className="block text-sm text-white/60 mb-2">Type</label>
              <p className="text-white capitalize">{transaction.type}</p>
            </div>
          </div>
          
          <div>
            <label className="block text-sm text-white/60 mb-2">Description</label>
            <p className="text-white">{transaction.description}</p>
          </div>
          
          <div>
            <label className="block text-sm text-white/60 mb-2">Reference</label>
            <p className="text-white font-mono">{transaction.reference}</p>
          </div>
        </div>
        
        <div className="p-6 border-t border-white/10 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all"
          >
            Close
          </button>
          <button className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-all">
            Download Receipt
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function Transactions() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [transactions, setTransactions] = useState(() => generateMockTransactions(50));
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [filteredTransactions, setFilteredTransactions] = useState(transactions);
  const [loading, setLoading] = useState(false);

  const handleSelectTransaction = (transaction) => {
    setSelectedTransaction(transaction);
  };

  const handleSort = (key, direction) => {
    const sorted = [...filteredTransactions].sort((a, b) => {
      if (key === 'date') {
        const diff = new Date(a[key]) - new Date(b[key]);
        return direction === 'asc' ? diff : -diff;
      }
      if (key === 'amount') {
        return direction === 'asc' ? a[key] - b[key] : b[key] - a[key];
      }
      if (typeof a[key] === 'string') {
        return direction === 'asc' 
          ? a[key].localeCompare(b[key])
          : b[key].localeCompare(a[key]);
      }
      return 0;
    });
    setFilteredTransactions(sorted);
  };

  const handleFilter = (filters) => {
    setLoading(true);
    setTimeout(() => {
      let filtered = [...transactions];
      
      if (filters.search) {
        filtered = filtered.filter(t => 
          t.merchant.toLowerCase().includes(filters.search.toLowerCase()) ||
          t.description.toLowerCase().includes(filters.search.toLowerCase()) ||
          t.category.toLowerCase().includes(filters.search.toLowerCase())
        );
      }
      
      if (filters.status && filters.status !== 'all') {
        filtered = filtered.filter(t => t.status === filters.status);
      }
      
      if (filters.type && filters.type !== 'all') {
        filtered = filtered.filter(t => t.type === filters.type);
      }
      
      setFilteredTransactions(filtered);
      setLoading(false);
    }, 300);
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
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Transactions</h1>
            <p className="text-gray-400">Review and manage your financial activity</p>
          </motion.div>
          
          <TransactionTable
            transactions={filteredTransactions}
            onSelect={handleSelectTransaction}
            onSort={handleSort}
            onFilter={handleFilter}
            loading={loading}
          />
        </div>
      </main>
      
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      
      <AnimatePresence>
        {selectedTransaction && (
          <TransactionModal
            transaction={selectedTransaction}
            onClose={() => setSelectedTransaction(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}