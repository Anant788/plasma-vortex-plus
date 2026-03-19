import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function TransactionTable({ transactions, onSelect, onSort, onFilter, loading }) {
  const [sortKey, setSortKey] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedRows, setSelectedRows] = useState(new Set());

  const handleSort = (key) => {
    const direction = sortKey === key && sortDirection === 'asc' ? 'desc' : 'asc';
    setSortKey(key);
    setSortDirection(direction);
    if (onSort) onSort(key, direction);
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (onFilter) onFilter({ search: value, status: statusFilter, type: typeFilter });
  };

  const handleStatusFilter = (status) => {
    setStatusFilter(status);
    if (onFilter) onFilter({ search: searchTerm, status, type: typeFilter });
  };

  const handleTypeFilter = (type) => {
    setTypeFilter(type);
    if (onFilter) onFilter({ search: searchTerm, status: statusFilter, type });
  };

  const toggleRowSelection = (id) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
  };

  const toggleAllSelection = () => {
    if (selectedRows.size === transactions.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(transactions.map(t => t.id)));
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-500/10 text-green-400';
      case 'pending': return 'bg-yellow-500/10 text-yellow-400';
      case 'failed': return 'bg-red-500/10 text-red-400';
      default: return 'bg-gray-500/10 text-gray-400';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'payment': return 'CreditCard';
      case 'transfer': return 'ArrowRightLeft';
      case 'deposit': return 'ArrowDownCircle';
      case 'withdrawal': return 'ArrowUpCircle';
      case 'refund': return 'RotateCcw';
      default: return 'DollarSign';
    }
  };

  const SortIcon = ({ column }) => {
    if (sortKey !== column) return <Icon name="ArrowUpDown" className="w-3 h-3 ml-1 opacity-50" />;
    return sortDirection === 'asc' 
      ? <Icon name="ArrowUp" className="w-3 h-3 ml-1" />
      : <Icon name="ArrowDown" className="w-3 h-3 ml-1" />;
  };

  return (
    <div className="w-full font-['Inter']">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_8px_32px_rgba(94,106,210,0.1)]"
      >
        <div className="p-6 border-b border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-semibold text-white">Transactions</h2>
              <span className="px-3 py-1 bg-white/10 text-white/70 text-sm rounded-full">
                {transactions.length} total
              </span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Icon name="Search" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type="text"
                  placeholder="Search transactions..."
                  value={searchTerm}
                  onChange={handleSearch}
                  className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-indigo-400 transition-colors"
                />
              </div>
              
              <select
                value={statusFilter}
                onChange={(e) => handleStatusFilter(e.target.value)}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-indigo-400 transition-colors"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
              
              <select
                value={typeFilter}
                onChange={(e) => handleTypeFilter(e.target.value)}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-indigo-400 transition-colors"
              >
                <option value="all">All Types</option>
                <option value="payment">Payment</option>
                <option value="transfer">Transfer</option>
                <option value="deposit">Deposit</option>
                <option value="withdrawal">Withdrawal</option>
                <option value="refund">Refund</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-white/10">
              <tr>
                <th className="p-4 text-left">
                  <input
                    type="checkbox"
                    checked={selectedRows.size === transactions.length && transactions.length > 0}
                    onChange={toggleAllSelection}
                    className="w-4 h-4 rounded border-white/20 bg-white/5 text-indigo-500 focus:ring-indigo-500"
                  />
                </th>
                <th className="p-4 text-left">
                  <button
                    onClick={() => handleSort('date')}
                    className="flex items-center text-white/70 hover:text-white transition-colors"
                  >
                    Date
                    <SortIcon column="date" />
                  </button>
                </th>
                <th className="p-4 text-left">
                  <button
                    onClick={() => handleSort('description')}
                    className="flex items-center text-white/70 hover:text-white transition-colors"
                  >
                    Description
                    <SortIcon column="description" />
                  </button>
                </th>
                <th className="p-4 text-left">
                  <button
                    onClick={() => handleSort('type')}
                    className="flex items-center text-white/70 hover:text-white transition-colors"
                  >
                    Type
                    <SortIcon column="type" />
                  </button>
                </th>
                <th className="p-4 text-left">
                  <button
                    onClick={() => handleSort('status')}
                    className="flex items-center text-white/70 hover:text-white transition-colors"
                  >
                    Status
                    <SortIcon column="status" />
                  </button>
                </th>
                <th className="p-4 text-right">
                  <button
                    onClick={() => handleSort('amount')}
                    className="flex items-center justify-end text-white/70 hover:text-white transition-colors"
                  >
                    Amount
                    <SortIcon column="amount" />
                  </button>
                </th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            
            <tbody>
              <AnimatePresence>
                {loading ? (
                  <tr>
                    <td colSpan="7" className="p-12 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <Icon name="Loader2" className="w-6 h-6 text-indigo-400 animate-spin" />
                        <span className="text-white/60">Loading transactions...</span>
                      </div>
                    </td>
                  </tr>
                ) : transactions.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="p-12 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <Icon name="Inbox" className="w-8 h-8 text-white/30" />
                        <span className="text-white/60">No transactions found</span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  transactions.map((transaction, index) => (
                    <motion.tr
                      key={transaction.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors group"
                    >
                      <td className="p-4">
                        <input
                          type="checkbox"
                          checked={selectedRows.has(transaction.id)}
                          onChange={() => toggleRowSelection(transaction.id)}
                          className="w-4 h-4 rounded border-white/20 bg-white/5 text-indigo-500 focus:ring-indigo-500"
                        />
                      </td>
                      <td className="p-4 text-white/80">
                        {format(new Date(transaction.date), 'MMM dd, yyyy')}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                            <Icon name={getTypeIcon(transaction.type)} className="w-4 h-4 text-indigo-400" />
                          </div>
                          <div>
                            <div className="text-white font-medium">{transaction.description}</div>
                            <div className="text-white/60 text-sm">{transaction.reference}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-white/80 capitalize">{transaction.type}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                          {transaction.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <span className={`font-semibold ${transaction.amount >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {transaction.amount >= 0 ? '+' : ''}{transaction.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => onSelect && onSelect(transaction)}
                          className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300 active:scale-95"
                        >
                          <Icon name="Eye" className="w-4 h-4" />
                        </button>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {selectedRows.size > 0 && (
          <div className="p-4 border-t border-white/10 bg-white/5">
            <div className="flex items-center justify-between">
              <span className="text-white/80">
                {selectedRows.size} transaction{selectedRows.size !== 1 ? 's' : ''} selected
              </span>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-indigo-500/20 text-indigo-400 rounded-lg hover:bg-indigo-500/30 transition-all duration-300 active:scale-95">
                  Export Selected
                </button>
                <button className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-all duration-300 active:scale-95">
                  Delete Selected
                </button>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default TransactionTable;