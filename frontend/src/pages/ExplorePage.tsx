import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';
import { useDestinations, useDeals } from '../hooks/useExplore';

const CATEGORIES = ['🔥 Trending', '🏖 Beach', '🏔 Hills', '🕌 Heritage', '🌿 Nature', '🎉 Festivals'];

export default function ExplorePage() {
  const navigate = useNavigate();
  const { data: destinations = [], isLoading } = useDestinations();
  const { data: deals = [] } = useDeals();
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <div className="page-container">
      {/* Header */}
      <div
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #0f0f1e 0%, var(--bg) 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-6 py-10">
          <p className="text-xs mb-2" style={{ color: 'var(--text2)' }}>✨ Discover something new</p>
          <h1 className="font-display text-4xl font-bold mb-5" style={{ letterSpacing: '-1px' }}>Explore India</h1>

          {/* Search bar */}
          <div
            className="flex items-center gap-3 px-4 py-3 rounded-2xl max-w-lg"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            <Search size={16} style={{ color: 'var(--text2)' }} />
            <span className="text-sm" style={{ color: 'var(--text2)' }}>Search destinations, cities…</span>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-3 px-6 py-4 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((cat, i) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(i)}
              className="px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0"
              style={
                activeCategory === i
                  ? { background: '#6c63ff22', border: '1px solid var(--accent)', color: 'var(--accent)' }
                  : { background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text2)' }
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-12">
        {/* Flash sale banner */}
        {deals.length > 0 && (
          <Link
            to="/explore/deals"
            className="flex items-center gap-3 p-4 rounded-2xl mb-8 transition-all hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #6c63ff22, #ff658422)', border: '1px solid #6c63ff44' }}
          >
            <div
              className="text-xl w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'linear-gradient(135deg, var(--accent), #a855f7)' }}
            >
              🏷️
            </div>
            <div className="flex-1">
              <div className="text-sm font-bold">Flash Sale — Up to 40% off</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--text2)' }}>Ends tonight · {deals.length} routes on sale</div>
            </div>
            <ArrowRight size={16} style={{ color: 'var(--text2)' }} />
          </Link>
        )}

        {/* Trending destinations */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-syne text-xl font-bold">Trending This Week</h2>
            <span className="text-sm cursor-pointer" style={{ color: 'var(--accent)' }}>See all →</span>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-44 rounded-2xl animate-pulse" style={{ background: 'var(--surface)' }} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {destinations.slice(0, 3).map((dest, i) => (
                <motion.div
                  key={dest.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link to={`/explore/${dest.slug}`}>
                    <div
                      className="rounded-2xl overflow-hidden cursor-pointer transition-transform hover:scale-[1.02] relative"
                      style={{ height: '160px', background: dest.bgGradient }}
                    >
                      <div
                        className="absolute inset-0 flex items-center justify-center text-6xl opacity-40 pointer-events-none"
                      >
                        {dest.icon}
                      </div>
                      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 20%, rgba(0,0,0,0.75) 100%)' }} />
                      <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
                        <div>
                          <div className="text-base font-bold text-white" style={{ letterSpacing: '-0.3px' }}>{dest.name}</div>
                          <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.7)' }}>{dest.state} · {dest.distanceTime} from {dest.fromCity}</div>
                        </div>
                        <div
                          className="px-2.5 py-1 rounded-lg text-xs font-bold text-white"
                          style={{ background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.25)' }}
                        >
                          from ₹{dest.cheapestFare}
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Weekend getaways */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-syne text-xl font-bold">Weekend Getaways</h2>
            <span className="text-sm cursor-pointer" style={{ color: 'var(--accent)' }}>See all →</span>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {destinations.map((dest, i) => (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link to={`/explore/${dest.slug}`}>
                  <div className="w-36 rounded-2xl overflow-hidden cursor-pointer flex-shrink-0 transition-transform hover:scale-[1.02]">
                    <div
                      className="h-24 flex items-center justify-center text-4xl relative"
                      style={{ background: dest.bgGradient }}
                    >
                      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.6) 100%)' }} />
                      <span className="relative z-10">{dest.icon}</span>
                    </div>
                    <div
                      className="p-2.5"
                      style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderTop: 'none' }}
                    >
                      <div className="text-xs font-semibold" style={{ color: 'var(--text)' }}>{dest.name}</div>
                      <div className="text-xs mt-0.5 font-semibold" style={{ color: 'var(--accent3)' }}>from ₹{dest.cheapestFare}</div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
