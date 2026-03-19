import React, { useState, useEffect } from 'react';
import { faker } from "@faker-js/faker";
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import MetricCard from '../components/MetricCard';
import AnalyticsCharts from '../components/AnalyticsCharts';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  month: () => faker.date?.month?.() || 'January',
  amount: () => parseFloat(faker.finance?.amount?.(1000, 10000, 2) || '5000.00'),
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  category: () => faker.commerce?.department?.() || 'General',
  color: () => faker.internet?.color?.() || '#5E6AD2',
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100)
};

const generateSpendingTrends = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.map(month => ({
    month,
    amount: fake.amount()
  }));
};

const generateIncomeVsExpenses = () => {
  const periods = ['Q1', 'Q2', 'Q3', 'Q4'];
  return periods.map(period => ({
    period,
    income: fake.amount() + 2000,
    expenses: fake.amount() - 500
  }));
};

const generateCashFlow = () => {
  const days = Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`);
  return days.map(date => ({
    date,
    inflow: fake.amount() / 2,
    outflow: fake.amount() / 3,
    net: fake.amount() / 4
  }));
};

const generateCategoryBreakdown = () => {
  const categories = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Bills', 'Healthcare', 'Education', 'Other'];
  return categories.map(category => ({
    name: category,
    value: fake.int({ min: 100, max: 2000 }),
    color: fake.color()
  }));
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Analytics() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [spendingTrends] = useState(() => generateSpendingTrends());
  const [incomeVsExpenses] = useState(() => generateIncomeVsExpenses());
  const [cashFlow] = useState(() => generateCashFlow());
  const [categoryBreakdown] = useState(() => generateCategoryBreakdown());

  const navLinks = [
    { label: 'Dashboard', route: '/' },
    { label: 'Analytics', route: '/analytics' },
    { label: 'Transactions', route: '/transactions' },
    { label: 'Accounts', route: '/accounts' },
    { label: 'Cards', route: '/cards' },
    { label: 'Payments', route: '/payments' },
    { label: 'Investments', route: '/investments' },
    { label: 'Settings', route: '/settings' }
  ];

  const footerLinks = [
    { label: 'Privacy', route: '/privacy' },
    { label: 'Terms', route: '/terms' },
    { label: 'Support', route: '/support' }
  ];

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <Header navLinks={navLinks} onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex">
        <motion.div
          initial={{ x: -280 }}
          animate={{ x: sidebarOpen ? 0 : -280 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="fixed lg:relative lg:translate-x-0 z-40"
        >
          <Sidebar activePage="analytics" isCollapsed={false} onNavigate={() => setSidebarOpen(false)} />
        </motion.div>
        
        <div className="flex-1 lg:ml-72">
          <motion.main
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="container mx-auto px-4 md:px-6 py-8"
          >
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Analytics</h1>
              <p className="text-gray-400 text-lg">Monitor your financial performance and insights</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <MetricCard
                label="Total Balance"
                value="$124,580.00"
                change="+8.2%"
                icon="Wallet"
                trend="up"
              />
              <MetricCard
                label="Monthly Income"
                value="$8,450.00"
                change="+12.5%"
                icon="TrendingUp"
                trend="up"
              />
              <MetricCard
                label="Monthly Expenses"
                value="$5,230.00"
                change="+3.1%"
                icon="TrendingDown"
                trend="down"
              />
              <MetricCard
                label="Savings Rate"
                value="38.1%"
                change="+5.4%"
                icon="PiggyBank"
                trend="up"
              />
            </div>

            <AnalyticsCharts
              spendingTrends={spendingTrends}
              incomeVsExpenses={incomeVsExpenses}
              cashFlow={cashFlow}
              categoryBreakdown={categoryBreakdown}
            />
          </motion.main>

          <Footer footerLinks={footerLinks} />
        </div>
      </div>

      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          />
        )}
      </AnimatePresence>
    </div>
  );
}