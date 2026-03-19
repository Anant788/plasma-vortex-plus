import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import InvestmentPortfolio from '../components/InvestmentPortfolio';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  amount: (min = 1000, max = 50000) => parseFloat(faker.finance?.amount?.({ min, max, dec: 2 }) || '10000.00'),
  symbol: () => faker.finance?.currencyCode?.() || 'AAPL',
  companyName: () => faker.company?.name?.() || 'Acme Inc',
  recentDate: () => faker.date?.recent?.({ days: 30 })?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
  float: (min = 10, max = 1000) => faker.number?.float?.({ min, max, precision: 0.01 }) || 100.00
};

const generateMockHoldings = () => [
  { symbol: 'AAPL', name: 'Apple Inc.', shares: 120, currentPrice: 175.43, value: 21051.60, change: 2.34, changePercent: 1.35 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', shares: 85, currentPrice: 378.85, value: 32202.25, change: -5.12, changePercent: -1.33 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 45, currentPrice: 138.21, value: 6219.45, change: 3.67, changePercent: 2.73 },
  { symbol: 'TSLA', name: 'Tesla Inc.', shares: 60, currentPrice: 248.50, value: 14910.00, change: -8.90, changePercent: -3.46 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', shares: 30, currentPrice: 875.28, value: 26258.40, change: 15.42, changePercent: 1.79 }
];

const generateMockAllocation = () => [
  { assetClass: 'Technology', percentage: 45, value: 94512.25 },
  { assetClass: 'Healthcare', percentage: 20, value: 42005.44 },
  { assetClass: 'Finance', percentage: 15, value: 31504.08 },
  { assetClass: 'Consumer', percentage: 12, value: 25203.27 },
  { assetClass: 'Energy', percentage: 8, value: 16802.18 }
];

const generateMockPerformance = () => [
  { date: '2024-01', value: 100000 },
  { date: '2024-02', value: 105000 },
  { date: '2024-03', value: 98000 },
  { date: '2024-04', value: 112000 },
  { date: '2024-05', value: 118000 },
  { date: '2024-06', value: 125000 }
];

function Investments() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [holdings] = useState(generateMockHoldings);
  const [allocation] = useState(generateMockAllocation);
  const [performance] = useState(generateMockPerformance);

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <Sidebar isCollapsed={sidebarCollapsed} />
      
      <main className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-72'}`}>
        <div className="container mx-auto px-4 md:px-6 py-10">
          <InvestmentPortfolio 
            holdings={holdings}
            allocation={allocation}
            performance={performance}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Investments;