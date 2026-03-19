import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import PaymentsForm from '../components/PaymentsForm';
import PaymentsHistory from '../components/PaymentsHistory';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  amount: () => parseFloat(faker.finance?.amount?.({ min: 100, max: 10000, dec: 2 }) || '1000.00'),
  accountName: () => faker.finance?.accountName?.() || 'Main Account',
  currency: () => faker.finance?.currency?.code?.() || 'USD',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
};

const generateAccounts = () => [
  { id: fake.uuid(), name: 'Checking Account', balance: fake.amount(), currency: fake.currency() },
  { id: fake.uuid(), name: 'Savings Account', balance: fake.amount(), currency: fake.currency() },
  { id: fake.uuid(), name: 'Business Account', balance: fake.amount(), currency: fake.currency() },
];

export default function Payments() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [accounts] = useState(() => generateAccounts());
  const [payments, setPayments] = useState([]);

  const handlePaymentSubmit = (data) => {
    const newPayment = {
      id: fake.uuid(),
      recipient: data.recipient.name,
      company: data.recipientType === 'bill' ? data.recipient.name : 'Transfer',
      amount: data.amount,
      status: data.schedule === 'later' ? 'scheduled' : 'pending',
      type: data.recipientType === 'bill' ? 'bill' : 'transfer',
      description: data.note || 'Payment sent',
      date: data.schedule === 'later' ? data.scheduledDate : fake.recentDate(),
    };
    setPayments(prev => [newPayment, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <Sidebar isCollapsed={!sidebarOpen} onNavigate={() => setSidebarOpen(false)} />
      
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-72' : 'lg:ml-20'} pt-20`}
      >
        <div className="container mx-auto px-4 md:px-6 py-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-6">Payments</h1>
              <PaymentsForm accounts={accounts} onSubmit={handlePaymentSubmit} />
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold">Payment History</h2>
              </div>
              <PaymentsHistory payments={payments} />
            </div>
          </motion.div>
        </div>
      </motion.main>
      
      <Footer />
    </div>
  );
}