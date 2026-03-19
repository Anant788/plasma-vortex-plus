import React, { useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import CardList from '../components/CardList';
import CardDetails from '../components/CardDetails';
import Footer from '../components/Footer';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  amount: (min = 10, max = 500) => parseFloat(faker.finance?.amount?.({ min, max, dec: 2 }) || '100.00'),
  recentDate: () => faker.date?.recent?.({ days: 30 })?.toISOString?.() || new Date().toISOString(),
  futureDate: () => faker.date?.future?.({ years: 3 })?.toISOString?.() || new Date().toISOString(),
  companyName: () => faker.company?.name?.() || 'Acme Inc',
  int: (options = { min: 1000, max: 9999 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 9000) + 1000
};

const generateMockCards = () => [
  {
    id: fake.uuid(),
    name: 'Platinum Rewards',
    type: 'Credit',
    network: 'Visa',
    lastFour: fake.int({ min: 1000, max: 9999 }).toString(),
    expiry: '12/25',
    holder: fake.fullName(),
    status: 'active',
    isFrozen: false,
    isVirtual: false,
    limit: fake.amount(5000, 20000),
    spentThisMonth: fake.amount(100, 3000),
    dailyLimit: fake.amount(1000, 3000),
    dailyUsed: fake.amount(100, 800),
    monthlyLimit: fake.amount(5000, 15000),
    monthlyUsed: fake.amount(1000, 4000)
  },
  {
    id: fake.uuid(),
    name: 'Business Debit',
    type: 'Debit',
    network: 'Mastercard',
    lastFour: fake.int({ min: 1000, max: 9999 }).toString(),
    expiry: '06/24',
    holder: fake.fullName(),
    status: 'active',
    isFrozen: true,
    isVirtual: false,
    limit: fake.amount(3000, 10000),
    spentThisMonth: fake.amount(500, 2000),
    dailyLimit: fake.amount(500, 2000),
    dailyUsed: fake.amount(50, 400),
    monthlyLimit: fake.amount(3000, 10000),
    monthlyUsed: fake.amount(500, 2500)
  },
  {
    id: fake.uuid(),
    name: 'Virtual Shopping',
    type: 'Virtual',
    network: 'Visa',
    lastFour: fake.int({ min: 1000, max: 9999 }).toString(),
    expiry: '03/26',
    holder: fake.fullName(),
    status: 'active',
    isFrozen: false,
    isVirtual: true,
    limit: fake.amount(1000, 5000),
    spentThisMonth: fake.amount(50, 800),
    dailyLimit: fake.amount(300, 1000),
    dailyUsed: fake.amount(20, 200),
    monthlyLimit: fake.amount(1000, 5000),
    monthlyUsed: fake.amount(100, 800)
  }
];

const generateMockActivity = () => [
  { id: fake.uuid(), merchant: fake.companyName(), amount: fake.amount(10, 200), date: '2 hours ago', type: 'purchase' },
  { id: fake.uuid(), merchant: fake.companyName(), amount: fake.amount(5, 50), date: '1 day ago', type: 'purchase' },
  { id: fake.uuid(), merchant: fake.companyName(), amount: fake.amount(20, 100), date: '3 days ago', type: 'refund' },
  { id: fake.uuid(), merchant: fake.companyName(), amount: fake.amount(15, 80), date: '1 week ago', type: 'purchase' },
  { id: fake.uuid(), merchant: fake.companyName(), amount: fake.amount(30, 150), date: '2 weeks ago', type: 'purchase' }
];

function Cards() {
  const [cards, setCards] = useState(() => generateMockCards());
  const [selectedCard, setSelectedCard] = useState(null);
  const [activity, setActivity] = useState(() => generateMockActivity());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleFreezeToggle = (id, frozen) => {
    setCards(prev => prev.map(c => c.id === id ? { ...c, isFrozen: !frozen } : c));
  };

  const handleSelectCard = (card) => {
    setSelectedCard(card);
  };

  const handleCloseDetails = () => {
    setSelectedCard(null);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <Sidebar isCollapsed={sidebarCollapsed} />
      
      <main className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-20' : 'ml-72'} pt-20`}>
        <div className="container mx-auto px-4 md:px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex items-center justify-between"
          >
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Cards</h1>
              <p className="text-gray-400">Manage your virtual and physical cards</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-2xl font-medium transition-all duration-300 flex items-center gap-2"
            >
              <Icon name="Plus" className="w-5 h-5" />
              Add Card
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <CardList cards={cards} onFreeze={handleFreezeToggle} onSelect={handleSelectCard} />
          </motion.div>
        </div>
      </main>

      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={handleCloseDetails}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <CardDetails
                card={selectedCard}
                activity={activity}
                onFreezeToggle={() => handleFreezeToggle(selectedCard.id, selectedCard.isFrozen)}
              />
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

export default Cards;