import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function OnboardingPage() {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-redirect after 5s
    const t = setTimeout(() => navigate('/'), 5000);
    return () => clearTimeout(t);
  }, [navigate]);

  const slides = [
    {
      icon: '🚂',
      title: 'One app for every journey',
      body: 'Compare trains, cabs, buses and flights side-by-side. Book in seconds. Travel smarter.',
    },
    {
      icon: '⚡',
      title: 'Best prices guaranteed',
      body: 'Our AI finds the cheapest fare across all providers in real-time. You always pay less.',
    },
    {
      icon: '📍',
      title: 'Track your ride live',
      body: 'Know exactly where your vehicle is. Get live ETAs and route progress for every booking.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden" style={{ background: '#0d0d1a' }}>
      {/* Glow */}
      <div
        className="absolute w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, #6c63ff33, transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
      />

      {/* Slides */}
      <div className="relative z-10 max-w-md w-full px-8 text-center">
        <div className="flex justify-center gap-4 mb-12">
          {['🚂', '🚗', '🚌', '✈️'].map((icon, i) => (
            <motion.div
              key={icon}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl backdrop-blur-sm"
              style={{ background: ['#6c63ff22', '#43e97b22', '#ff658422', '#f7971e22'][i], border: '1px solid rgba(255,255,255,0.1)' }}
            >
              {icon}
            </motion.div>
          ))}
        </div>

        <div className="font-display text-4xl font-bold mb-3" style={{ letterSpacing: '-1.5px' }}>
          Go<span style={{ color: 'var(--accent)' }}>Anywhere</span>
        </div>
        <div className="text-sm mb-12" style={{ color: 'var(--text2)' }}>Every journey. One app.</div>

        <div className="space-y-4">
          {slides.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 + 0.3 }}
              className="flex items-start gap-4 p-4 rounded-2xl text-left"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            >
              <div className="text-2xl mt-0.5">{s.icon}</div>
              <div>
                <div className="text-sm font-bold mb-1">{s.title}</div>
                <div className="text-xs leading-relaxed" style={{ color: 'var(--text2)' }}>{s.body}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          onClick={() => navigate('/')}
          className="btn-primary mt-8"
        >
          Get Started →
        </motion.button>
        <button
          onClick={() => navigate('/auth')}
          className="btn-secondary mt-3"
        >
          Sign in to existing account
        </button>
      </div>
    </div>
  );
}
