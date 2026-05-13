import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Lock } from 'lucide-react';
import { useBookingStore } from '../store/bookingStore';
import { useCreateBooking } from '../hooks/useBookings';
import api from '../lib/api';

const PAYMENT_METHODS = [
  { id: 'card', icon: '💳', name: 'Credit / Debit Card', detail: 'Visa •••• 4242', type: 'card' as const },
  { id: 'upi', icon: '📱', name: 'UPI', detail: 'GPay, PhonePe, BHIM', type: 'upi' as const },
  { id: 'wallet', icon: '👜', name: 'GoAnywhere Wallet', detail: 'Balance: ₹1,200', type: 'wallet' as const },
  { id: 'netbanking', icon: '🏦', name: 'Net Banking', detail: 'All major banks', type: 'netbanking' as const },
];

export default function PaymentPage() {
  const navigate = useNavigate();
  const { pendingBooking, selectedSeat, passengers, setConfirmedBooking } = useBookingStore();
  const createBooking = useCreateBooking();
  const [selectedMethod, setSelectedMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!pendingBooking) {
    return (
      <div className="page-container flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="text-5xl mb-4">💳</div>
          <h3 className="font-syne text-xl font-bold mb-2">Nothing to pay</h3>
          <Link to="/" className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '12px 24px' }}>Go home</Link>
        </div>
      </div>
    );
  }

  const handlePay = async () => {
    setError(''); setLoading(true);
    try {
      // Step 1: Create booking
      const booking = await createBooking.mutateAsync({
        ...pendingBooking,
        seat: selectedSeat,
        passengers: passengers.adults + passengers.children,
      });

      // Step 2: Create payment intent
      const intentRes = await api.post('/payments/create-intent', {
        bookingId: booking.id,
        method: selectedMethod,
      });

      // Step 3: Confirm payment
      await api.post('/payments/confirm', {
        intentId: intentRes.data.intentId,
        bookingId: booking.id,
      });

      setConfirmedBooking({ ...booking, status: 'confirmed' });
      navigate('/success');
    } catch (e: any) {
      setError(e.response?.data?.error || 'Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="max-w-lg mx-auto px-6 py-8">
        <Link to="/booking/current" className="inline-flex items-center gap-2 p-2 rounded-xl mb-6 transition-all hover:opacity-70"
          style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text2)' }}>
          <ArrowLeft size={16} />
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-2xl font-bold mb-6" style={{ letterSpacing: '-0.5px' }}>Choose payment</h1>

          {/* Amount card */}
          <div
            className="rounded-3xl p-6 mb-6 text-center relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, var(--accent), #a855f7)', boxShadow: '0 16px 48px #6c63ff44' }}
          >
            <div
              className="absolute w-32 h-32 rounded-full pointer-events-none"
              style={{ background: 'rgba(255,255,255,0.1)', top: '-20px', right: '-20px' }}
            />
            <div className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.7)' }}>Total Amount</div>
            <div className="font-display text-5xl font-bold" style={{ letterSpacing: '-2px' }}>
              ₹{pendingBooking.amount?.toLocaleString()}
            </div>
            <div className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
              {pendingBooking.from} → {pendingBooking.to} · {pendingBooking.provider}
            </div>
          </div>

          {/* Payment methods */}
          <h2 className="section-label mb-3">Payment method</h2>
          <div className="space-y-3 mb-6">
            {PAYMENT_METHODS.map((m) => (
              <button
                key={m.id}
                onClick={() => setSelectedMethod(m.id)}
                className="w-full flex items-center gap-4 p-4 rounded-2xl transition-all text-left"
                style={{
                  background: selectedMethod === m.id ? '#6c63ff11' : 'var(--surface2)',
                  border: `1px solid ${selectedMethod === m.id ? 'var(--accent)' : 'var(--border)'}`,
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: 'var(--surface)' }}
                >
                  {m.icon}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium" style={{ color: 'var(--text)' }}>{m.name}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--text2)' }}>{m.detail}</div>
                </div>
                <div
                  className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0"
                  style={{ borderColor: selectedMethod === m.id ? 'var(--accent)' : 'var(--border)' }}
                >
                  {selectedMethod === m.id && (
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--accent)' }} />
                  )}
                </div>
              </button>
            ))}
          </div>

          {error && <p className="text-sm mb-4 p-3 rounded-xl" style={{ color: 'var(--accent2)', background: '#ff658411', border: '1px solid #ff658433' }}>{error}</p>}

          <button className="btn-primary flex items-center justify-center gap-2" onClick={handlePay} disabled={loading}>
            <Lock size={16} />
            {loading ? 'Processing…' : `Pay ₹${pendingBooking.amount?.toLocaleString()} Securely`}
          </button>

          <p className="text-center text-xs mt-3" style={{ color: 'var(--text2)' }}>
            🔒 Secured by 256-bit SSL encryption · All payments are safe
          </p>
        </motion.div>
      </div>
    </div>
  );
}
