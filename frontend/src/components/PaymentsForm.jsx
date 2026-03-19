import React, { useState, useMemo } from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  amount: () => parseFloat(faker.finance?.amount?.({ min: 10, max: 5000, dec: 2 }) || '100.00'),
  companyName: () => faker.company?.name?.() || 'Acme Inc.',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function PaymentsForm({ accounts = [], onSubmit }) {
  const [form, setForm] = useState({
    fromAccountId: '',
    recipientType: 'contact',
    recipientId: '',
    amount: '',
    currency: 'USD',
    note: '',
    schedule: 'now',
    scheduledDate: '',
  });

  const [step, setStep] = useState(1);
  const [contacts] = useState(() =>
    Array.from({ length: 6 }, () => ({
      id: fake.uuid(),
      name: fake.fullName(),
      email: fake.email(),
      avatar: 'https://placehold.co/40x40/e2e8f0/64748b?text=U',
    }))
  );

  const [bills] = useState(() =>
    Array.from({ length: 4 }, () => ({
      id: fake.uuid(),
      name: fake.companyName(),
      dueDate: fake.recentDate().split('T')[0],
      amount: fake.amount(),
      category: ['Utility', 'Internet', 'Insurance', 'Subscription'][Math.floor(Math.random() * 4)],
    }))
  );

  const fromAccount = useMemo(
    () => accounts.find((a) => a.id === form.fromAccountId),
    [accounts, form.fromAccountId]
  );

  const recipient = useMemo(() => {
    if (form.recipientType === 'contact') {
      return contacts.find((c) => c.id === form.recipientId);
    }
    return bills.find((b) => b.id === form.recipientId);
  }, [contacts, bills, form.recipientId, form.recipientType]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => setStep((s) => Math.min(s + 1, 3));
  const handleBack = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({
        ...form,
        fromAccount,
        recipient,
        amount: parseFloat(form.amount),
      });
    }
  };

  const canProceed = () => {
    if (step === 1) return form.fromAccountId && form.recipientId && form.amount && parseFloat(form.amount) > 0;
    if (step === 2) return true;
    return false;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full max-w-2xl mx-auto font-['Inter']"
    >
      <div className="bg-[#1A1B23]/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_8px_32px_0_rgba(94,106,210,0.2)] p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-semibold text-white">Send Payment</h2>
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 rounded-full transition-all duration-300 ${
                  step >= s ? 'bg-indigo-400 w-6' : 'bg-white/20 w-2'
                }`}
              />
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">From Account</label>
                <select
                  name="fromAccountId"
                  value={form.fromAccountId}
                  onChange={handleChange}
                  className="w-full bg-[#050506] border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                  required
                >
                  <option value="">Select account</option>
                  {accounts.map((acc) => (
                    <option key={acc.id} value={acc.id}>
                      {acc.name} • {acc.balance} {acc.currency}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Recipient Type</label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, recipientType: 'contact', recipientId: '' }))}
                    className={`flex-1 px-4 py-2 rounded-2xl border transition ${
                      form.recipientType === 'contact'
                        ? 'bg-indigo-500/20 border-indigo-400 text-white'
                        : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                    }`}
                  >
                    Contact
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, recipientType: 'bill', recipientId: '' }))}
                    className={`flex-1 px-4 py-2 rounded-2xl border transition ${
                      form.recipientType === 'bill'
                        ? 'bg-indigo-500/20 border-indigo-400 text-white'
                        : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                    }`}
                  >
                    Bill
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  {form.recipientType === 'contact' ? 'Select Contact' : 'Select Bill'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-52 overflow-y-auto pr-2">
                  {form.recipientType === 'contact'
                    ? contacts.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, recipientId: c.id }))}
                          className={`flex items-center gap-3 p-3 rounded-2xl border transition ${
                            form.recipientId === c.id
                              ? 'bg-indigo-500/20 border-indigo-400'
                              : 'bg-white/5 border-white/10 hover:bg-white/10'
                          }`}
                        >
                          <img src={c.avatar} alt="" className="w-10 h-10 rounded-full" />
                          <div className="text-left">
                            <div className="text-white font-medium">{c.name}</div>
                            <div className="text-white/60 text-sm">{c.email}</div>
                          </div>
                        </button>
                      ))
                    : bills.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, recipientId: b.id }))}
                          className={`flex items-center justify-between p-3 rounded-2xl border transition ${
                            form.recipientId === b.id
                              ? 'bg-indigo-500/20 border-indigo-400'
                              : 'bg-white/5 border-white/10 hover:bg-white/10'
                          }`}
                        >
                          <div className="text-left">
                            <div className="text-white font-medium">{b.name}</div>
                            <div className="text-white/60 text-sm">{b.category}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-white font-semibold">${b.amount.toFixed(2)}</div>
                            <div className="text-white/60 text-xs">Due {b.dueDate}</div>
                          </div>
                        </button>
                      ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60">$</span>
                  <input
                    type="number"
                    name="amount"
                    value={form.amount}
                    onChange={handleChange}
                    placeholder="0.00"
                    min="0.01"
                    step="0.01"
                    className="w-full bg-[#050506] border border-white/10 rounded-2xl pl-8 pr-4 py-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                    required
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Schedule</label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, schedule: 'now', scheduledDate: '' }))}
                    className={`flex-1 px-4 py-2 rounded-2xl border transition ${
                      form.schedule === 'now'
                        ? 'bg-indigo-500/20 border-indigo-400 text-white'
                        : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                    }`}
                  >
                    Send Now
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, schedule: 'later' }))}
                    className={`flex-1 px-4 py-2 rounded-2xl border transition ${
                      form.schedule === 'later'
                        ? 'bg-indigo-500/20 border-indigo-400 text-white'
                        : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                    }`}
                  >
                    Schedule Later
                  </button>
                </div>
              </div>

              {form.schedule === 'later' && (
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">Date</label>
                  <input
                    type="date"
                    name="scheduledDate"
                    value={form.scheduledDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full bg-[#050506] border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                    required
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Note (optional)</label>
                <textarea
                  name="note"
                  value={form.note}
                  onChange={handleChange}
                  placeholder="Add a note..."
                  rows={3}
                  className="w-full bg-[#050506] border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition resize-none"
                />
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/60">From</span>
                  <span className="text-white font-medium">{fromAccount?.name || '—'}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/60">To</span>
                  <span className="text-white font-medium">
                    {recipient
                      ? form.recipientType === 'contact'
                        ? recipient.name
                        : recipient.name
                      : '—'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/60">Amount</span>
                  <span className="text-white font-semibold">${parseFloat(form.amount || 0).toFixed(2)}</span>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center space-y-4"
            >
              <div className="w-20 h-20 bg-indigo-500/20 border-2 border-indigo-400 rounded-full flex items-center justify-center mx-auto">
                <Icon name="Check" className="w-10 h-10 text-indigo-300" />
              </div>
              <h3 className="text-xl font-semibold text-white">Confirm Payment</h3>
              <p className="text-white/60">Review the details below and confirm your payment.</p>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2 text-left">
                <div className="flex items-center justify-between">
                  <span className="text-white/60">From Account</span>
                  <span className="text-white">{fromAccount?.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Recipient</span>
                  <span className="text-white">{recipient?.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Amount</span>
                  <span className="text-white font-semibold">${parseFloat(form.amount).toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Schedule</span>
                  <span className="text-white">{form.schedule === 'now' ? 'Now' : form.scheduledDate}</span>
                </div>
                {form.note && (
                  <div className="flex items-center justify-between">
                    <span className="text-white/60">Note</span>
                    <span className="text-white">{form.note}</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          <div className="flex items-center justify-between pt-4">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className={`px-4 py-2 rounded-2xl border transition ${
                step === 1
                  ? 'border-white/10 text-white/40 cursor-not-allowed'
                  : 'border-white/20 text-white hover:bg-white/10'
              }`}
            >
              Back
            </button>
            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={!canProceed()}
                className={`px-6 py-2 rounded-2xl font-medium transition ${
                  canProceed()
                    ? 'bg-indigo-500 text-white hover:bg-indigo-600 active:scale-95'
                    : 'bg-white/10 text-white/40 cursor-not-allowed'
                }`}
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                className="px-6 py-2 rounded-2xl font-medium bg-green-500 text-black hover:bg-green-400 active:scale-95 transition"
              >
                Confirm & Send
              </button>
            )}
          </div>
        </form>
      </div>
    </motion.div>
  );
}