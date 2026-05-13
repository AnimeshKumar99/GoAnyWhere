import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Home, Map, Ticket, User, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

const navLinks = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/explore', label: 'Explore', icon: Map },
  { to: '/trips', label: 'My Trips', icon: Ticket },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function Navbar() {
  const { user, clearAuth } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = () => {
    clearAuth();
    navigate('/auth');
    setMobileOpen(false);
  };

  return (
    <nav
      className="sticky top-0 z-50 border-b"
      style={{ background: 'rgba(13,13,26,0.85)', backdropFilter: 'blur(20px)', borderColor: 'var(--border)' }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center h-16 gap-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-content-center text-lg"
            style={{ background: 'linear-gradient(135deg, var(--accent), #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            ✈
          </div>
          <span className="font-display text-lg font-bold tracking-tight" style={{ letterSpacing: '-0.5px' }}>
            Go<span style={{ color: 'var(--accent)' }}>Anywhere</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1 flex-1">
          {navLinks.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
            return (
              <Link
                key={to}
                to={to}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150"
                style={{
                  color: active ? 'var(--accent)' : 'var(--text2)',
                  background: active ? '#6c63ff18' : 'transparent',
                }}
              >
                <Icon size={15} />
                {label}
              </Link>
            );
          })}
        </div>

        {/* Auth */}
        <div className="hidden md:flex items-center gap-3 ml-auto">
          {user ? (
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold"
                style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: 'white' }}
              >
                {user.name.charAt(0)}
              </div>
              <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>
                {user.name.split(' ')[0]}
              </span>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium transition-all"
                style={{ border: '1px solid var(--border)', color: 'var(--text2)', background: 'var(--surface2)' }}
              >
                <LogOut size={12} />
                Sign out
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/auth"
                className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
                style={{ color: 'var(--text2)', background: 'var(--surface2)', border: '1px solid var(--border)' }}
              >
                Sign in
              </Link>
              <Link
                to="/auth"
                className="px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all"
                style={{ background: 'linear-gradient(135deg, var(--accent), #a855f7)', boxShadow: '0 4px 14px #6c63ff44' }}
              >
                Get started
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden ml-auto p-2 rounded-xl"
          style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text)' }}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t px-4 py-4 space-y-1" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
          {navLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all"
              style={{
                color: location.pathname === to ? 'var(--accent)' : 'var(--text2)',
                background: location.pathname === to ? '#6c63ff18' : 'transparent',
              }}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
          <div className="pt-2 border-t mt-2 flex flex-col gap-2" style={{ borderColor: 'var(--border)' }}>
            {user ? (
              <button onClick={handleSignOut} className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm" style={{ color: 'var(--text2)' }}>
                <LogOut size={16} /> Sign out ({user.name.split(' ')[0]})
              </button>
            ) : (
              <Link
                to="/auth"
                onClick={() => setMobileOpen(false)}
                className="btn-primary text-center py-3"
                style={{ width: '100%', display: 'block', textDecoration: 'none', textAlign: 'center' }}
              >
                Sign in / Get started
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
