import React, { useState, useRef } from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function UserProfileSettings({ profile = {}, onUpdate }) {
  const [form, setForm] = useState({
    avatar: profile.avatar || 'https://placehold.co/150x150/e2e8f0/64748b?text=User',
    name: profile.name || '',
    email: profile.email || '',
    phone: profile.phone || '',
    bio: profile.bio || ''
  });

  const [status, setStatus] = useState({ loading: false, success: false });
  const fileInput = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, avatar: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    setStatus({ loading: true, success: false });
    await new Promise((res) => setTimeout(res, 800));
    onUpdate?.(form);
    setStatus({ loading: false, success: true });
    setTimeout(() => setStatus((s) => ({ ...s, success: false })), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-3xl mx-auto"
    >
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold text-white">Profile Settings</h2>
          <button
            onClick={handleSave}
            disabled={status.loading}
            className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-500 active:scale-95 disabled:opacity-60 transition-all duration-300"
          >
            {status.loading ? (
              <Icon name="Loader2" className="w-4 h-4 animate-spin" />
            ) : status.success ? (
              <Icon name="Check" className="w-4 h-4" />
            ) : (
              <Icon name="Save" className="w-4 h-4" />
            )}
            <span>{status.loading ? 'Saving...' : status.success ? 'Saved' : 'Save Changes'}</span>
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1 flex flex-col items-center">
            <div className="relative w-32 h-32 rounded-2xl overflow-hidden border-2 border-white/10">
              <img
                src={form.avatar}
                alt="Avatar"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=User';
                }}
              />
              <button
                onClick={() => fileInput.current?.click()}
                className="absolute inset-0 bg-black/40 flex items-center justify-center text-white opacity-0 hover:opacity-100 transition-opacity duration-300"
              >
                <Icon name="Camera" className="w-6 h-6" />
              </button>
            </div>
            <input
              ref={fileInput}
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />
            <p className="mt-3 text-sm text-gray-300">Click to change avatar</p>
          </div>

          <div className="md:col-span-2 grid gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+1 000 000 0000"
                className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Bio</label>
              <textarea
                name="bio"
                value={form.bio}
                onChange={handleChange}
                rows={4}
                placeholder="Tell us a bit about yourself..."
                className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none transition"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}