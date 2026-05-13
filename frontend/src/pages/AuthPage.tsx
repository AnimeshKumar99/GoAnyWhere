import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';
import api from '../lib/api';
import { useAuthStore } from '../store/authStore';

type Mode = 'login' | 'signup' | 'otp';

export default function AuthPage() {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();

  const [mode, setMode] = useState<Mode>('signup');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpPhone, setOtpPhone] = useState('');

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSignup = async () => {
    setError(''); setLoading(true);
    try {
      const res = await api.post('/auth/signup', form);
      setAuth(res.data.user, res.data.token);
      navigate('/');
    } catch (e: any) {
      setError(e.response?.data?.error || 'Sign up failed. Please try again.');
    } finally { setLoading(false); }
  };

  const handleLogin = async () => {
    setError(''); setLoading(true);
    try {
      const res = await api.post('/auth/login', { email: form.email, password: form.password });
      setAuth(res.data.user, res.data.token);
      navigate('/');
    } catch (e: any) {
      const data = e.response?.data;
      if (data?.redirect === 'signup') {
        // No account found — switch to signup with pre-filled email and a banner
        setMode('signup');
        setError(data.error);
      } else {
        setError(data?.error || 'Sign in failed. Please try again.');
      }
    } finally { setLoading(false); }
  };

  const handleSendOtp = async () => {
    setError(''); setLoading(true);
    try {
      await api.post('/auth/send-otp', { phone: form.phone || otpPhone });
      setOtpPhone(form.phone || otpPhone);
      setMode('otp');
    } catch (e: any) {
      setError(e.response?.data?.error || 'Failed to send OTP');
    } finally { setLoading(false); }
  };

  const handleVerifyOtp = async () => {
    setError(''); setLoading(true);
    try {
      const res = await api.post('/auth/verify-otp', { phone: otpPhone, otp: otp.join('') });
      setAuth(res.data.user, res.data.token);
      navigate('/');
    } catch (e: any) {
      setError(e.response?.data?.error || 'Invalid OTP');
    } finally { setLoading(false); }
  };

  const handleOtpInput = (i: number, v: string) => {
    const next = [...otp];
    next[i] = v.slice(-1);
    setOtp(next);
    if (v && i < 5) {
      const el = document.getElementById(`otp-${i + 1}`);
      if (el) (el as HTMLInputElement).focus();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ background: '#0a0a0f' }}>
      {/* Background glow */}
      <div
        className="fixed w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, #6c63ff12, transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md rounded-3xl p-8"
        style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
      >
        {/* Back to home */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-sm mb-6 transition-all hover:opacity-70"
          style={{ color: 'var(--text2)' }}
        >
          <ArrowLeft size={14} /> Back to home
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
            style={{ background: 'linear-gradient(135deg, var(--accent), #a855f7)' }}
          >
            ✈
          </div>
          <span className="font-display text-xl font-bold" style={{ letterSpacing: '-0.5px' }}>
            Go<span style={{ color: 'var(--accent)' }}>Anywhere</span>
          </span>
        </div>

        <AnimatePresence mode="wait">
          {mode === 'otp' ? (
            <motion.div key="otp" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="font-display text-2xl font-bold mb-1" style={{ letterSpacing: '-0.5px' }}>OTP Verification</h2>
              <p className="text-sm mb-6" style={{ color: 'var(--text2)' }}>
                Enter the 6-digit code sent to <strong style={{ color: 'var(--text)' }}>{otpPhone}</strong>.
                <br /><span className="text-xs" style={{ color: 'var(--accent)' }}>Demo OTP: 123456</span>
              </p>
              <div className="flex gap-2 justify-center mb-6">
                {otp.map((v, i) => (
                  <input
                    id={`otp-${i}`}
                    key={i}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={v}
                    onChange={(e) => handleOtpInput(i, e.target.value)}
                    className="w-12 h-14 rounded-xl text-center text-xl font-bold outline-none transition-all"
                    style={{
                      background: 'var(--surface2)',
                      border: v ? '1px solid var(--accent)' : '1px solid var(--border)',
                      color: v ? 'var(--accent)' : 'var(--text)',
                    }}
                  />
                ))}
              </div>
              {error && <p className="text-sm text-center mb-4" style={{ color: 'var(--accent2)' }}>{error}</p>}
              <button className="btn-primary" onClick={handleVerifyOtp} disabled={loading || otp.join('').length < 6}>
                {loading ? 'Verifying…' : 'Verify OTP →'}
              </button>
              <button className="btn-secondary mt-3" onClick={() => setMode('signup')}>← Back</button>
            </motion.div>
          ) : (
            <motion.div key={mode} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="font-display text-2xl font-bold mb-1" style={{ letterSpacing: '-0.5px' }}>
                {mode === 'signup' ? 'Create your account' : 'Welcome back'}
              </h2>
              <p className="text-sm mb-6" style={{ color: 'var(--text2)' }}>
                {mode === 'signup' ? 'Join 2M+ travellers worldwide' : 'Sign in to your GoAnywhere account'}
              </p>

              <div className="space-y-4">
                {mode === 'signup' && (
                  <div>
                    <label className="section-label block mb-1.5">Full Name</label>
                    <input className="form-input" placeholder="Rahul Sharma" value={form.name} onChange={(e) => update('name', e.target.value)} />
                  </div>
                )}
                <div>
                  <label className="section-label block mb-1.5">Email Address</label>
                  <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => update('email', e.target.value)} />
                </div>
                {mode === 'signup' && (
                  <div>
                    <label className="section-label block mb-1.5">Phone Number</label>
                    <input className="form-input" placeholder="+91 98765 43210" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
                  </div>
                )}
                <div className="relative">
                  <label className="section-label block mb-1.5">Password</label>
                  <input
                    className="form-input pr-12"
                    type={showPass ? 'text' : 'password'}
                    placeholder="Min. 8 characters"
                    value={form.password}
                    onChange={(e) => update('password', e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-4 top-9 transition-all hover:opacity-70"
                    style={{ color: 'var(--text2)' }}
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Social sign in */}
              <div className="flex items-center gap-3 my-5">
                <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
                <span className="text-xs" style={{ color: 'var(--text2)' }}>or continue with</span>
                <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
              </div>
              <div className="grid grid-cols-2 gap-3 mb-5">
                {[{ icon: '🇬', label: 'Google' }, { icon: '', label: 'Apple' }].map(({ icon, label }) => (
                  <button
                    key={label}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all hover:opacity-80"
                    style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text)' }}
                    onClick={() => { setError('Social login coming soon! Use email/password.'); }}
                  >
                    {icon} {label}
                  </button>
                ))}
              </div>

              {error && <p className="text-sm mb-4 p-3 rounded-xl" style={{ color: 'var(--accent2)', background: '#ff658411', border: '1px solid #ff658433' }}>{error}</p>}

              <button
                className="btn-primary"
                onClick={mode === 'signup' ? handleSignup : handleLogin}
                disabled={loading}
              >
                {loading ? 'Please wait…' : mode === 'signup' ? 'Create Account →' : 'Sign In →'}
              </button>

              {mode === 'signup' && (
                <button className="btn-secondary mt-3" onClick={handleSendOtp} disabled={!form.phone}>
                  📱 Sign up with OTP instead
                </button>
              )}

              <p className="text-center text-sm mt-4" style={{ color: 'var(--text2)' }}>
                {mode === 'signup' ? (
                  <>Already have an account?{' '}
                    <button onClick={() => { setMode('login'); setError(''); }} style={{ color: 'var(--accent)' }} className="font-medium">Sign in</button>
                  </>
                ) : (
                  <>New to GoAnywhere?{' '}
                    <button onClick={() => { setMode('signup'); setError(''); }} style={{ color: 'var(--accent)' }} className="font-medium">Create account</button>
                  </>
                )}
              </p>

              {/* Demo credentials hint */}
              <div className="mt-4 p-3 rounded-xl text-xs" style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text2)' }}>
                <strong style={{ color: 'var(--accent3)' }}>Demo account:</strong> rahul@example.com / password123
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
