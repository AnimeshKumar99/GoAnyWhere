import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Wallet, Calendar, Zap } from 'lucide-react';
import { useDestination } from '../hooks/useExplore';
import { useSearchStore } from '../store/searchStore';

export default function DestinationPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { setParams } = useSearchStore();
  const { data: dest, isLoading } = useDestination(slug!);

  if (isLoading) {
    return (
      <div className="page-container flex items-center justify-center min-h-[60vh]">
        <div className="text-center text-3xl animate-bounce">🗺️</div>
      </div>
    );
  }

  if (!dest) {
    return (
      <div className="page-container flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="text-5xl mb-4">❓</div>
          <h3 className="font-syne text-xl font-bold mb-4">Destination not found</h3>
          <Link to="/explore" className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '12px 24px' }}>Back to explore</Link>
        </div>
      </div>
    );
  }

  const handleBook = (route: any) => {
    setParams({ from: route.from, to: dest.name, mode: route.mode, date: '', passengers: 1 });
    navigate('/results');
  };

  return (
    <div className="page-container">
      {/* Hero */}
      <div className="relative overflow-hidden" style={{ height: '320px', background: dest.bgGradient }}>
        <div className="absolute inset-0 flex items-center justify-center text-[120px] opacity-30 pointer-events-none select-none">
          {dest.icon}
        </div>
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.85) 100%)' }}
        />
        <div className="absolute top-6 left-6 z-10">
          <Link to="/explore" className="p-2 rounded-xl text-white inline-flex items-center transition-all hover:opacity-70" style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)' }}>
            <ArrowLeft size={16} />
          </Link>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
          <div className="flex flex-wrap gap-2 mb-3">
            {dest.tags?.map((tag: string) => (
              <span key={tag} className="px-2.5 py-1 rounded-lg text-xs font-medium text-white"
                style={{ background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)' }}>
                {tag}
              </span>
            ))}
          </div>
          <h1 className="font-display text-5xl font-bold text-white" style={{ letterSpacing: '-2px' }}>{dest.name}</h1>
          <p className="text-white/70 text-sm mt-1">{dest.state}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-3 gap-3 mb-8"
        >
          {[
            { icon: <Clock size={16} />, label: 'Best time', value: dest.bestMonth },
            { icon: <Wallet size={16} />, label: 'Budget', value: `₹${dest.cheapestFare}+` },
            { icon: <Calendar size={16} />, label: 'Duration', value: dest.distanceTime },
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl p-4 text-center" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div className="flex items-center justify-center mb-2" style={{ color: 'var(--accent)' }}>{stat.icon}</div>
              <div className="text-xs mb-1" style={{ color: 'var(--text2)' }}>{stat.label}</div>
              <div className="text-xs font-semibold" style={{ color: 'var(--text)' }}>{stat.value}</div>
            </div>
          ))}
        </motion.div>

        {/* About */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="mb-8">
          <h2 className="font-syne text-lg font-bold mb-3">About {dest.name}</h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text2)' }}>{dest.desc}</p>
        </motion.div>

        {/* Route options */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="mb-8">
          <h2 className="font-syne text-lg font-bold mb-4">How to reach</h2>
          <div className="space-y-3">
            {dest.routes?.map((route: any, i: number) => (
              <div
                key={i}
                className="flex items-center gap-4 p-4 rounded-2xl"
                style={{
                  background: route.bestPick ? '#6c63ff11' : 'var(--surface2)',
                  border: `1px solid ${route.bestPick ? 'var(--accent)' : 'var(--border)'}`,
                }}
              >
                  <div className="text-2xl">{route.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{route.name}</span>
                    {route.bestPick && (
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold"
                        style={{ background: '#6c63ff22', color: 'var(--accent)', border: '1px solid #6c63ff33' }}>
                        <Zap size={10} /> Best pick
                      </span>
                    )}
                  </div>
                  <div className="text-xs mt-0.5 flex items-center gap-2" style={{ color: 'var(--text2)' }}>
                    <span>{route.meta}</span>
                    <span>·</span>
                    <span>from ₹{route.price}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleBook(route)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold transition-all hover:opacity-80"
                  style={{ background: 'linear-gradient(135deg, var(--accent), #a855f7)', color: 'white' }}
                >
                  Book
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tips */}
        {dest.tips && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="p-5 rounded-2xl"
            style={{ background: '#43e97b08', border: '1px solid #43e97b22' }}
          >
            <h2 className="font-syne text-sm font-bold mb-3 flex items-center gap-2" style={{ color: 'var(--accent3)' }}>
              💡 Travel Tips
            </h2>
            <ul className="space-y-2">
              {dest.tips.map((tip: string, i: number) => (
                <li key={i} className="flex gap-2 text-sm" style={{ color: 'var(--text2)' }}>
                  <span style={{ color: 'var(--accent3)' }}>•</span> {tip}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </div>
  );
}
