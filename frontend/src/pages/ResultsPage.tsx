import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, SlidersHorizontal } from 'lucide-react';
import ResultCard from '../components/ResultCard';
import { useSearch } from '../hooks/useSearch';
import { useSearchStore } from '../store/searchStore';
import { TransportMode } from '../types';

const MODES: { id: TransportMode; label: string; icon: string }[] = [
  { id: 'all', label: 'All', icon: '🔀' },
  { id: 'train', label: 'Train', icon: '🚂' },
  { id: 'cab', label: 'Cab', icon: '🚗' },
  { id: 'bus', label: 'Bus', icon: '🚌' },
  { id: 'flight', label: 'Flight', icon: '✈️' },
  { id: 'bike', label: 'Bike', icon: '🛵' },
];

type SortKey = 'price' | 'duration' | 'rating';

export default function ResultsPage() {
  const [sp] = useSearchParams();
  const navigate = useNavigate();
  const { setParams } = useSearchStore();

  const from = sp.get('from') || '';
  const to = sp.get('to') || '';
  const date = sp.get('date') || '';
  const mode = (sp.get('mode') || 'all') as TransportMode;
  const passengers = parseInt(sp.get('passengers') || '1');

  const [activeMode, setActiveMode] = useState<TransportMode>(mode);
  const [sortBy, setSortBy] = useState<SortKey>('price');

  useEffect(() => {
    setParams({ from, to, date, mode: activeMode, passengers });
  }, [from, to, date, activeMode, passengers]);

  const { data, isLoading } = useSearch({ from, to, date, mode: activeMode });

  const results = [...(data?.results || [])].sort((a, b) => {
    if (sortBy === 'price') return a.price - b.price;
    if (sortBy === 'duration') return a.durationMins - b.durationMins;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  const formattedDate = date ? new Date(date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }) : '';

  return (
    <div className="page-container">
      {/* Sticky header */}
      <div
        className="sticky top-16 z-30 border-b"
        style={{ background: 'rgba(13,13,26,0.9)', backdropFilter: 'blur(20px)', borderColor: 'var(--border)' }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4 mb-4">
            <Link to="/" className="p-2 rounded-xl transition-all hover:opacity-70" style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text)' }}>
              <ArrowLeft size={16} />
            </Link>
            <div className="flex-1 min-w-0">
              <div className="text-base font-bold truncate" style={{ color: 'var(--text)' }}>{from} → {to}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--text2)' }}>{formattedDate} · {passengers} passenger{passengers > 1 ? 's' : ''}</div>
            </div>
            <button
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium"
              style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text2)' }}
              onClick={() => navigate('/')}
            >
              <SlidersHorizontal size={13} /> Modify
            </button>
          </div>

          {/* Mode filter */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {MODES.map((m) => (
              <button
                key={m.id}
                onClick={() => setActiveMode(m.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0"
                style={
                  activeMode === m.id
                    ? { background: 'var(--accent)', color: 'white', border: '1px solid transparent' }
                    : { background: 'var(--surface2)', color: 'var(--text2)', border: '1px solid var(--border)' }
                }
              >
                {m.icon} {m.label} {m.id === 'all' && data?.results?.length ? `(${data.results.length})` : ''}
              </button>
            ))}
          </div>
        </div>

        {/* Sort bar */}
        <div className="max-w-7xl mx-auto px-6 pb-3 flex items-center gap-2">
          <span className="text-xs" style={{ color: 'var(--text2)' }}>Sort:</span>
          {(['price', 'duration', 'rating'] as SortKey[]).map((k) => (
            <button
              key={k}
              onClick={() => setSortBy(k)}
              className="px-3 py-1 rounded-lg text-xs font-medium transition-all"
              style={sortBy === k ? { background: '#6c63ff22', color: 'var(--accent)', border: '1px solid #6c63ff44' } : { background: 'var(--surface2)', color: 'var(--text2)', border: '1px solid var(--border)' }}
            >
              {k.charAt(0).toUpperCase() + k.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-36 rounded-2xl animate-pulse" style={{ background: 'var(--surface)' }} />
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="font-syne text-xl font-bold mb-2">No results found</h3>
            <p className="text-sm mb-6" style={{ color: 'var(--text2)' }}>Try a different mode or date</p>
            <Link to="/" className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '12px 24px' }}>
              Modify search
            </Link>
          </div>
        ) : (
          <motion.div className="space-y-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="text-sm" style={{ color: 'var(--text2)' }}>
              {results.length} option{results.length !== 1 ? 's' : ''} found
            </p>
            {results.map((r, i) => (
              <motion.div key={r.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <ResultCard result={r} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
