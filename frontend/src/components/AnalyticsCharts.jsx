import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function AnalyticsCharts({ spendingTrends, incomeVsExpenses, cashFlow, categoryBreakdown }) {
  const [activeTab, setActiveTab] = useState('spending');

  const tabs = [
    { id: 'spending', label: 'Spending Trends', icon: 'TrendingUp' },
    { id: 'income', label: 'Income vs Expenses', icon: 'BarChart3' },
    { id: 'cashflow', label: 'Cash Flow', icon: 'Activity' },
    { id: 'categories', label: 'Categories', icon: 'PieChart' }
  ];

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
        ease: 'easeOut'
      }
    }
  };

  const chartColors = {
    primary: '#5E6AD2',
    positive: '#10B981',
    negative: '#EF4444',
    grid: 'rgba(255, 255, 255, 0.1)',
    text: '#FFFFFF'
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1A1B23]/90 backdrop-blur-sm rounded-xl p-4 border border-white/10 shadow-xl">
          <p className="text-white font-medium mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: ${entry.value?.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    switch (activeTab) {
      case 'spending':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={spendingTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="month" stroke={chartColors.text} />
              <YAxis stroke={chartColors.text} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="amount" 
                stroke={chartColors.primary} 
                strokeWidth={3}
                dot={{ fill: chartColors.primary, strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, fill: chartColors.primary }}
              />
            </LineChart>
          </ResponsiveContainer>
        );
      
      case 'income':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={incomeVsExpenses}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="period" stroke={chartColors.text} />
              <YAxis stroke={chartColors.text} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="income" fill={chartColors.positive} radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" fill={chartColors.negative} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
      
      case 'cashflow':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={cashFlow}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="date" stroke={chartColors.text} />
              <YAxis stroke={chartColors.text} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="inflow" 
                stroke={chartColors.positive} 
                strokeWidth={2}
                dot={{ fill: chartColors.positive }}
              />
              <Line 
                type="monotone" 
                dataKey="outflow" 
                stroke={chartColors.negative} 
                strokeWidth={2}
                dot={{ fill: chartColors.negative }}
              />
              <Line 
                type="monotone" 
                dataKey="net" 
                stroke={chartColors.primary} 
                strokeWidth={3}
                dot={{ fill: chartColors.primary }}
              />
            </LineChart>
          </ResponsiveContainer>
        );
      
      case 'categories':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={categoryBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryBreakdown?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color || chartColors.primary} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        );
      
      default:
        return null;
    }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full bg-[#1A1B23]/50 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl shadow-[#5E6AD2]/10"
    >
      <div className="p-8">
        <motion.div variants={itemVariants} className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Financial Analytics</h2>
            <p className="text-gray-400">Track your spending patterns and financial health</p>
          </div>
          <div className="mt-4 lg:mt-0 flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                variants={itemVariants}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-[#5E6AD2] text-white shadow-lg shadow-[#5E6AD2]/30'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon name={tab.icon} size={16} />
                <span className="hidden sm:inline">{tab.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="bg-[#050506]/80 rounded-2xl p-6 border border-white/5"
        >
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            {renderChart()}
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Total Income</span>
              <Icon name="ArrowUpRight" className="text-green-400" size={16} />
            </div>
            <p className="text-2xl font-bold text-white mt-1">$45,230</p>
            <p className="text-sm text-green-400 mt-1">+12.5% from last month</p>
          </div>
          
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Total Expenses</span>
              <Icon name="ArrowDownRight" className="text-red-400" size={16} />
            </div>
            <p className="text-2xl font-bold text-white mt-1">$32,150</p>
            <p className="text-sm text-red-400 mt-1">+5.2% from last month</p>
          </div>
          
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Net Cash Flow</span>
              <Icon name="TrendingUp" className="text-blue-400" size={16} />
            </div>
            <p className="text-2xl font-bold text-white mt-1">$13,080</p>
            <p className="text-sm text-blue-400 mt-1">+18.7% from last month</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}