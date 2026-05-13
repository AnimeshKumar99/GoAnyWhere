import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Clock } from 'lucide-react';
import SearchBox from '../components/SearchBox';
import { useAuthStore } from '../store/authStore';
import { usePopularRoutes } from '../hooks/useSearch';
import { useSearchStore } from '../store/searchStore';

const FEATURES = [
  { icon: '🚂', title: 'Trains', desc: 'All IRCTC routes' },
  { icon: '🚗', title: 'Cabs', desc: 'Uber & Ola intercity' },
  { icon: '🚌', title: 'Buses', desc: 'RedBus & KSRTC' },
  { icon: '✈️', title: 'Flights', desc: 'IndiGo, Air India +' },
  { icon: '🛵', title: 'Bikes', desc: 'Rapido bike taxis' },
];

const RECENT = [
  { from: 'Mumbai', to: 'Pune', mode: 'Train', price: '₹350', when: 'Yesterday' },
  { from: 'Bangalore', to: 'Chennai', mode: 'Bus', price: '₹620', when: '3 days ago' },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { setParams } = useSearchStore();
  const { data: popular = [] } = usePopularRoutes();

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="page-container">
      {/* Hero section */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, #6c63ff18 0%, transparent 70%)' }}
        />
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 relative">
          <div className="max-w-2xl">
            {user && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm mb-3"
                style={{ color: 'var(--text2)' }}
              >
                {greeting()}, <strong style={{ color: 'var(--text)' }}>{user.name.split(' ')[0]} 👋</strong>
              </motion.p>
            )}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="font-display font-bold mb-4 leading-tight"
              style={{ fontSize: 'clamp(36px, 5vw, 64px)', letterSpacing: '-2px', color: 'var(--text)' }}
            >
              Every journey.<br />
              <span style={{ color: 'var(--accent)' }}>One app.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg mb-10 leading-relaxed"
              style={{ color: 'var(--text2)' }}
            >
              Compare trains, cabs, buses and flights side-by-side.
              Book in seconds. Travel smarter.
            </motion.p>

            {/* Transport mode icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="flex gap-3 mb-10 flex-wrap"
            >
              {FEATURES.map(({ icon, title, desc }) => (
                <div
                  key={title}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                >
                  <span className="text-base">{icon}</span>
                  <div>
                    <div className="font-medium text-xs" style={{ color: 'var(--text)' }}>{title}</div>
                    <div className="text-xs" style={{ color: 'var(--text2)' }}>{desc}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Search box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl"
          >
            <SearchBox />
          </motion.div>
        </div>
      </section>

      {/* Popular routes */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp size={18} style={{ color: 'var(--accent)' }} />
            <h2 className="font-syne text-xl font-bold">Popular Routes</h2>
          </div>
          <button
            onClick={() => navigate('/explore')}
            className="flex items-center gap-1 text-sm transition-all hover:opacity-80"
            style={{ color: 'var(--accent)' }}
          >
            See all <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {popular.map((route: any) => (
            <button
              key={`${route.from}-${route.to}`}
              onClick={() => {
                setParams({ from: route.from, to: route.to, fromCode: route.fromCode, toCode: route.toCode });
                navigate(`/results?from=${route.from}&to=${route.to}&date=${new Date().toISOString().split('T')[0]}&mode=all&passengers=1`);
              }}
              className="flex items-center gap-4 p-4 rounded-2xl text-left transition-all hover:border-opacity-80 group"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            >
              <div
                className="text-2xl w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: '#6c63ff18' }}
              >
                🔥
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold truncate" style={{ color: 'var(--text)' }}>
                  {route.from} → {route.to}
                </div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text2)' }}>
                  From ₹{route.price} · {route.time}
                </div>
              </div>
              <ArrowRight size={14} style={{ color: 'var(--text2)' }} className="group-hover:translate-x-1 transition-transform" />
            </button>
          ))}
        </div>
      </section>

      {/* Recent searches (if logged in) */}
      {user && (
        <section className="max-w-7xl mx-auto px-6 pb-12">
          <div className="flex items-center gap-2 mb-6">
            <Clock size={18} style={{ color: 'var(--text2)' }} />
            <h2 className="font-syne text-xl font-bold">Recent Searches</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {RECENT.map((r) => (
              <button
                key={`${r.from}-${r.to}`}
                onClick={() => {
                  setParams({ from: r.from, to: r.to });
                  navigate(`/results?from=${r.from}&to=${r.to}&date=${new Date().toISOString().split('T')[0]}&mode=all&passengers=1`);
                }}
                className="flex items-center gap-4 p-4 rounded-2xl text-left transition-all hover:opacity-90"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                <div className="text-xl">🕒</div>
                <div>
                  <div className="text-sm font-medium" style={{ color: 'var(--text)' }}>{r.from} → {r.to}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--text2)' }}>{r.when} · {r.mode} · {r.price}</div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      {!user && (
        <section className="max-w-7xl mx-auto px-6 pb-16">
          <div
            className="rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #6c63ff22, #ff658411)', border: '1px solid #6c63ff33' }}
          >
            <div
              className="absolute w-64 h-64 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, #6c63ff18, transparent 70%)', top: '-50%', right: '10%' }}
            />
            <h2 className="font-display text-3xl font-bold mb-3" style={{ letterSpacing: '-1px' }}>
              Join 2M+ smart travellers
            </h2>
            <p className="text-base mb-6" style={{ color: 'var(--text2)' }}>
              Sign up free. No credit card needed. Book your first trip in under 60 seconds.
            </p>
            <button
              className="btn-primary"
              style={{ width: 'auto', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px' }}
              onClick={() => navigate('/auth')}
            >
              Get Started Free <ArrowRight size={16} />
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
