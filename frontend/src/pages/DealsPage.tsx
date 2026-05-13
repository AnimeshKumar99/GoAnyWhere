import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDeals } from '../hooks/useExplore';

export default function DealsPage() {
  const { data: deals = [], isLoading } = useDeals();
  const [copiedCode, setCopiedCode] = useState('');
  const [countdown] = useState('04:32:11');

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  return (
    <div className="page-container">
      {/* Hero */}
      <div
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, var(--accent), #a855f7, #ec4899)', paddingBottom: '2px' }}
      >
        <div
          className="absolute w-64 h-64 rounded-full pointer-events-none"
          style={{ background: 'rgba(255,255,255,0.08)', top: '-40px', right: '-40px' }}
        />
        <div className="px-6 pt-8 pb-10 relative z-10">
          <Link to="/explore" className="inline-flex items-center gap-1.5 text-white/70 text-sm mb-5 hover:text-white transition-colors">
            <ArrowLeft size={14} /> Back to Explore
          </Link>
          <div className="text-xs font-bold uppercase tracking-widest mb-2 text-white/70">⚡ Limited Time</div>
          <h1 className="font-display text-4xl font-bold text-white mb-2" style={{ letterSpacing: '-1.5px' }}>
            Flash Sale 🔥
          </h1>
          <p className="text-white/70 text-sm mb-5">Grab deals before they're gone</p>
          {/* Countdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-white/70">Ends in:</span>
            {countdown.split(':').map((t, i) => (
              <div key={i} className="flex items-center gap-1">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center font-display text-lg font-bold text-white"
                  style={{ background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(8px)' }}
                >
                  {t}
                </div>
                {i < 2 && <span className="text-white/60 font-bold text-sm">:</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => <div key={i} className="h-28 rounded-2xl animate-pulse" style={{ background: 'var(--surface)' }} />)}
          </div>
        ) : (
          <div className="space-y-4">
            {deals.map((deal, i) => (
              <motion.div
                key={deal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl p-5"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                    style={{ background: 'var(--surface2)' }}
                  >
                    {deal.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold">{deal.title}</span>
                      {deal.tag && (
                        <span
                          className="px-2 py-0.5 rounded-full text-xs font-bold"
                          style={{
                            background: deal.tag === 'hot' ? '#ff658422' : deal.tag === 'new' ? '#6c63ff22' : '#f7971e22',
                            color: deal.tag === 'hot' ? 'var(--accent2)' : deal.tag === 'new' ? 'var(--accent)' : 'var(--accent4)',
                            border: `1px solid ${deal.tag === 'hot' ? '#ff658444' : deal.tag === 'new' ? '#6c63ff44' : '#f7971e44'}`,
                          }}
                        >
                          {deal.tagLabel}
                        </span>
                      )}
                    </div>
                    <p className="text-xs mt-1 mb-3" style={{ color: 'var(--text2)' }}>{deal.meta}</p>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => copyCode(deal.code)}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all hover:opacity-80"
                        style={{
                          background: copiedCode === deal.code ? '#43e97b22' : 'var(--surface2)',
                          border: `1px solid ${copiedCode === deal.code ? 'var(--accent3)' : 'var(--border)'}`,
                          color: copiedCode === deal.code ? 'var(--accent3)' : 'var(--text)',
                          fontFamily: 'monospace',
                          letterSpacing: '1px',
                        }}
                      >
                        {deal.code}
                        <span>{copiedCode === deal.code ? '✓ Copied' : '⎘'}</span>
                      </button>
                      <span
                        className="font-display text-xl font-bold"
                        style={{ color: 'var(--accent3)' }}
                      >
                        {deal.discount}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
