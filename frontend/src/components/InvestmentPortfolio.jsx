import React, { useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const InvestmentPortfolio = ({ holdings = [], allocation = [], performance = [] }) => {
  const [activeTab, setActiveTab] = useState('allocation');

  const defaultHoldings = holdings.length ? holdings : [
    { symbol: 'AAPL', name: 'Apple Inc.', shares: 120, price: 175.43, change: 2.34, changePercent: 1.35 },
    { symbol: 'MSFT', name: 'Microsoft Corp.', shares: 85, price: 378.85, change: -5.12, changePercent: -1.33 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 45, price: 138.21, change: 3.67, changePercent: 2.73 },
    { symbol: 'TSLA', name: 'Tesla Inc.', shares: 60, price: 248.50, change: -8.90, changePercent: -3.46 },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', shares: 30, price: 875.28, change: 15.42, changePercent: 1.79 }
  ];

  const defaultAllocation = allocation.length ? allocation : [
    { name: 'Technology', value: 45, color: '#5E6AD2' },
    { name: 'Healthcare', value: 20, color: '#10B981' },
    { name: 'Finance', value: 15, color: '#F59E0B' },
    { name: 'Consumer', value: 12, color: '#EF4444' },
    { name: 'Energy', value: 8, color: '#8B5CF6' }
  ];

  const defaultPerformance = performance.length ? performance : [
    { date: '2024-01', value: 100000 },
    { date: '2024-02', value: 105000 },
    { date: '2024-03', value: 98000 },
    { date: '2024-04', value: 112000 },
    { date: '2024-05', value: 118000 },
    { date: '2024-06', value: 125000 }
  ];

  const totalValue = defaultHoldings.reduce((sum, h) => sum + (h.shares * h.price), 0);
  const totalChange = defaultHoldings.reduce((sum, h) => sum + (h.shares * h.change), 0);
  const totalChangePercent = (totalChange / (totalValue - totalChange)) * 100;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full font-['Inter'] text-white"
    >
      <motion.div variants={itemVariants} className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Investment Portfolio</h2>
        <div className="flex items-center gap-6">
          <div>
            <p className="text-4xl font-bold">${totalValue.toLocaleString()}</p>
            <p className={`text-sm flex items-center gap-1 ${totalChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              <Icon name={totalChange >= 0 ? 'TrendingUp' : 'TrendingDown'} className="w-4 h-4" />
              ${Math.abs(totalChange).toLocaleString()} ({totalChangePercent.toFixed(2)}%)
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 bg-[#1A1B23]/60 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-[0_8px_32px_rgba(94,106,210,0.2)]"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">Portfolio Performance</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('performance')}
                className={`px-3 py-1 rounded-lg text-sm transition-all duration-300 ${
                  activeTab === 'performance'
                    ? 'bg-[#5E6AD2] text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                Growth
              </button>
              <button
                onClick={() => setActiveTab('allocation')}
                className={`px-3 py-1 rounded-lg text-sm transition-all duration-300 ${
                  activeTab === 'allocation'
                    ? 'bg-[#5E6AD2] text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                Allocation
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'performance' ? (
              <motion.div
                key="performance"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="h-80"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={defaultPerformance}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                    <XAxis dataKey="date" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1A1B23',
                        border: '1px solid #ffffff20',
                        borderRadius: '8px'
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#5E6AD2"
                      fill="url(#colorGradient)"
                      strokeWidth={2}
                    />
                    <defs>
                      <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#5E6AD2" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#5E6AD2" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>
            ) : (
              <motion.div
                key="allocation"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="h-80"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={defaultAllocation}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {defaultAllocation.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1A1B23',
                        border: '1px solid #ffffff20',
                        borderRadius: '8px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap justify-center gap-4 mt-4">
                  {defaultAllocation.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-gray-300">{item.name} ({item.value}%)</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="bg-[#1A1B23]/60 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-[0_8px_32px_rgba(94,106,210,0.2)]"
        >
          <h3 className="text-xl font-semibold mb-4">Top Holdings</h3>
          <div className="space-y-4">
            {defaultHoldings.slice(0, 3).map((holding) => (
              <div key={holding.symbol} className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{holding.symbol}</p>
                  <p className="text-sm text-gray-400">{holding.shares} shares</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">${(holding.shares * holding.price).toLocaleString()}</p>
                  <p className={`text-sm ${holding.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {holding.changePercent >= 0 ? '+' : ''}{holding.changePercent.toFixed(2)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        variants={itemVariants}
        className="bg-[#1A1B23]/60 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-[0_8px_32px_rgba(94,106,210,0.2)]"
      >
        <h3 className="text-xl font-semibold mb-6">Holdings Details</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-4 text-gray-300">Symbol</th>
                <th className="text-left py-3 px-4 text-gray-300">Name</th>
                <th className="text-right py-3 px-4 text-gray-300">Shares</th>
                <th className="text-right py-3 px-4 text-gray-300">Price</th>
                <th className="text-right py-3 px-4 text-gray-300">Value</th>
                <th className="text-right py-3 px-4 text-gray-300">Change</th>
              </tr>
            </thead>
            <tbody>
              {defaultHoldings.map((holding) => (
                <motion.tr
                  key={holding.symbol}
                  variants={itemVariants}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors duration-200"
                >
                  <td className="py-4 px-4 font-medium">{holding.symbol}</td>
                  <td className="py-4 px-4 text-gray-300">{holding.name}</td>
                  <td className="py-4 px-4 text-right">{holding.shares}</td>
                  <td className="py-4 px-4 text-right">${holding.price.toFixed(2)}</td>
                  <td className="py-4 px-4 text-right font-medium">
                    ${(holding.shares * holding.price).toLocaleString()}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className={`flex items-center justify-end gap-1 ${holding.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      <Icon name={holding.change >= 0 ? 'TrendingUp' : 'TrendingDown'} className="w-4 h-4" />
                      <span>{holding.change >= 0 ? '+' : ''}{holding.changePercent.toFixed(2)}%</span>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default InvestmentPortfolio;