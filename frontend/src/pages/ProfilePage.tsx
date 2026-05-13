import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Edit2, LogOut, ChevronRight, MapPin, Wallet, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useProfile, useUpdateProfile } from '../hooks/useProfile';
import { useAuthStore } from '../store/authStore';

const MENU_SECTIONS = [
  {
    title: 'Trips & Receipts',
    items: [
      { icon: '🗺️', label: 'My Trips', href: '/trips' },
      { icon: '📥', label: 'Downloaded Receipts', href: '/trips' },
    ],
  },
  {
    title: 'Account',
    items: [
      { icon: '🔒', label: 'Change Password', href: '#' },
      { icon: '🔔', label: 'Notifications', href: '#' },
      { icon: '💳', label: 'Linked Payments', href: '#' },
    ],
  },
  {
    title: 'Preferences',
    items: [
      { icon: '🌐', label: 'Language', href: '#', right: 'English' },
      { icon: '🌙', label: 'Dark Mode', href: '#', right: 'On' },
      { icon: '💬', label: 'About', href: '#' },
    ],
  },
];

export default function ProfilePage() {
  const navigate = useNavigate();
  const { clearAuth } = useAuthStore();
  const { data: profile, isLoading } = useProfile();
  const updateProfile = useUpdateProfile();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const startEdit = () => {
    setName(profile?.name || '');
    setPhone(profile?.phone || '');
    setEditing(true);
  };

  const saveEdit = async () => {
    await updateProfile.mutateAsync({ name, phone });
    setEditing(false);
  };

  const initials = profile?.name?.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2) || 'GA';

  const handleLogout = () => {
    clearAuth();
    navigate('/auth');
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div
        className="relative overflow-hidden py-8 px-6"
        style={{ background: 'linear-gradient(180deg, #0f0f1e 0%, var(--bg) 100%)' }}
      >
        <div className="max-w-lg mx-auto">
          <p className="section-label mb-6">Profile</p>

          {isLoading ? (
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl animate-pulse" style={{ background: 'var(--surface)' }} />
              <div className="flex-1">
                <div className="h-4 rounded-lg animate-pulse mb-2 w-32" style={{ background: 'var(--surface)' }} />
                <div className="h-3 rounded-lg animate-pulse w-48" style={{ background: 'var(--surface)' }} />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center font-display text-xl font-bold text-white shrink-0"
                style={{ background: 'linear-gradient(135deg, var(--accent), #a855f7)', boxShadow: '0 8px 24px #6c63ff44' }}
              >
                {initials}
              </div>
              <div className="flex-1 min-w-0">
                {editing ? (
                  <div className="space-y-2">
                    <input
                      className="form-input text-sm py-2"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Full name"
                    />
                    <input
                      className="form-input text-sm py-2"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="Phone number"
                    />
                  </div>
                ) : (
                  <>
                    <div className="font-syne text-lg font-bold">{profile?.name}</div>
                    <div className="text-sm" style={{ color: 'var(--text2)' }}>{profile?.email}</div>
                    {profile?.phone && <div className="text-xs mt-0.5" style={{ color: 'var(--text2)' }}>{profile.phone}</div>}
                  </>
                )}
              </div>
              <button
                onClick={editing ? saveEdit : startEdit}
                className="p-2.5 rounded-xl transition-all hover:opacity-70"
                style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text2)' }}
              >
                {editing ? '✓' : <Edit2 size={14} />}
              </button>
            </div>
          )}

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3 mt-6">
            {[
              { icon: <MapPin size={14} />, value: '12', label: 'Trips' },
              { icon: <Wallet size={14} />, value: '₹1,200', label: 'Saved' },
              { icon: <Star size={14} />, value: 'Gold', label: 'Status' },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl py-3 px-2 text-center"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                <div className="flex items-center justify-center mb-1" style={{ color: 'var(--accent)' }}>{s.icon}</div>
                <div className="font-syne font-bold text-sm">{s.value}</div>
                <div className="text-xs" style={{ color: 'var(--text2)' }}>{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="max-w-lg mx-auto px-6 py-6 space-y-6">
        {MENU_SECTIONS.map((section) => (
          <div key={section.title}>
            <p className="section-label mb-3">{section.title}</p>
            <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
              {section.items.map((item, i) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="flex items-center gap-3 px-4 py-3.5 transition-all hover:opacity-80"
                  style={{
                    background: 'var(--surface)',
                    borderTop: i > 0 ? '1px solid var(--border)' : 'none',
                  }}
                >
                  <span className="text-base w-7 text-center">{item.icon}</span>
                  <span className="flex-1 text-sm" style={{ color: 'var(--text)' }}>{item.label}</span>
                  {item.right && <span className="text-xs" style={{ color: 'var(--text2)' }}>{item.right}</span>}
                  <ChevronRight size={14} style={{ color: 'var(--text2)' }} />
                </Link>
              ))}
            </div>
          </div>
        ))}

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-semibold transition-all hover:opacity-80"
          style={{ background: '#ff658411', border: '1px solid #ff658433', color: 'var(--accent2)' }}
        >
          <LogOut size={15} /> Sign out
        </button>
      </div>
    </div>
  );
}
