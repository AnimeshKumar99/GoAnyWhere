import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Minus, Plus } from 'lucide-react';
import SeatMap from '../components/SeatMap';
import { useSearchStore } from '../store/searchStore';
import { useBookingStore } from '../store/bookingStore';
import { useCreateBooking } from '../hooks/useBookings';

export default function BookingPage() {
  const navigate = useNavigate();
  const { params } = useSearchStore();
  const { pendingBooking, selectedSeat, passengers, setSelectedSeat, setPassengers, setPendingBooking } = useBookingStore();
  const createBooking = useCreateBooking();

  const [adults, setAdults] = useState(passengers.adults);
  const [children, setChildren] = useState(passengers.children);

  if (!pendingBooking) {
    return (
      <div className="page-container flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="text-5xl mb-4">🎫</div>
          <h3 className="font-syne text-xl font-bold mb-2">No booking in progress</h3>
          <Link to="/" className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '12px 24px' }}>Search rides</Link>
        </div>
      </div>
    );
  }

  const basePrice = pendingBooking.amount! - (pendingBooking.gst || 0) - Math.round((pendingBooking.amount! - (pendingBooking.gst || 0)) * 0.1 / 1.1);
  const serviceFee = Math.round(basePrice * 0.1);
  const total = basePrice + serviceFee + (pendingBooking.gst || 0);

  const handleContinue = async () => {
    setPassengers({ adults, children });
    const updated = {
      ...pendingBooking,
      seat: selectedSeat,
      passengers: adults + children,
      amount: total,
    };
    setPendingBooking(updated);
    navigate('/payment');
  };

  const modeIcon = pendingBooking.mode === 'train' ? '🚂' : pendingBooking.mode === 'cab' ? '🚗' : pendingBooking.mode === 'bus' ? '🚌' : pendingBooking.mode === 'flight' ? '✈️' : '🛵';

  return (
    <div className="page-container">
      {/* Hero */}
      <div
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a1040 0%, #0f1a10 100%)', minHeight: '180px' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 100% 100% at 0% 100%, #6c63ff33, transparent 60%)' }}
        />
        <div className="max-w-7xl mx-auto px-6 py-8 relative">
          <Link to="/results" className="inline-flex items-center gap-2 p-2 rounded-xl mb-4 transition-all hover:opacity-70"
            style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', color: 'white' }}>
            <ArrowLeft size={16} />
          </Link>
          <h1 className="font-display text-2xl font-bold" style={{ letterSpacing: '-0.5px' }}>
            {pendingBooking.from} → {pendingBooking.to} {modeIcon}
          </h1>
          <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.7)' }}>
            {pendingBooking.provider} · {pendingBooking.date ? new Date(pendingBooking.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }) : ''}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Seat map */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="rounded-2xl p-6" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <h2 className="font-syne text-lg font-bold mb-5">Select Seat</h2>
              <SeatMap selectedSeat={selectedSeat} onSelect={setSelectedSeat} />
            </div>
          </motion.div>

          {/* Right: Passengers + Summary */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-4">
            {/* Passengers */}
            <div className="rounded-2xl p-6" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <h2 className="font-syne text-lg font-bold mb-4">Passengers</h2>
              {[
                { label: 'Adults', sub: 'Age 12+', val: adults, set: setAdults, min: 1 },
                { label: 'Children', sub: 'Age 2–11', val: children, set: setChildren, min: 0 },
              ].map(({ label, sub, val, set, min }) => (
                <div key={label} className="flex items-center justify-between p-4 rounded-xl mb-2" style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}>
                  <div>
                    <div className="text-sm font-medium" style={{ color: 'var(--text)' }}>{label}</div>
                    <div className="text-xs mt-0.5" style={{ color: 'var(--text2)' }}>{sub}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => set(Math.max(min, val - 1))}
                      className="w-8 h-8 rounded-xl flex items-center justify-center transition-all hover:opacity-70"
                      style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)' }}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-lg font-bold w-6 text-center" style={{ color: 'var(--text)' }}>{val}</span>
                    <button
                      onClick={() => set(val + 1)}
                      className="w-8 h-8 rounded-xl flex items-center justify-center transition-all hover:opacity-70"
                      style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)' }}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Price summary */}
            <div className="rounded-2xl p-6" style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}>
              <h2 className="font-syne text-lg font-bold mb-4">Price Summary</h2>
              <div className="space-y-3">
                {[
                  { label: `Base fare × ${adults + children}`, value: `₹${basePrice.toLocaleString()}` },
                  { label: 'Service fee (10%)', value: `₹${serviceFee}` },
                  { label: 'GST (5%)', value: `₹${pendingBooking.gst || 0}` },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between text-sm" style={{ color: 'var(--text2)' }}>
                    <span>{label}</span><span>{value}</span>
                  </div>
                ))}
                <div className="h-px" style={{ background: 'var(--border)' }} />
                <div className="flex justify-between text-base font-bold" style={{ color: 'var(--text)' }}>
                  <span>Total</span>
                  <span style={{ color: 'var(--accent3)' }}>₹{total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <button className="btn-primary" onClick={handleContinue} disabled={createBooking.isPending}>
              {createBooking.isPending ? 'Please wait…' : 'Continue to Payment →'}
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
