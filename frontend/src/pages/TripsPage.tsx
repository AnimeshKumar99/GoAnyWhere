import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, RotateCcw, Eye, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useBookings } from '../hooks/useBookings';
import { useSearchStore } from '../store/searchStore';
import { downloadReceipt } from '../lib/receipt';
import TicketCard from '../components/TicketCard';
import { Booking } from '../types';

const DATE_FILTERS = ['All', 'This month', 'Last 3 months', 'Last 6 months'];

const MODE_ICON: Record<string, string> = { train: '🚆', cab: '🚕', bus: '🚌', flight: '✈️', bike: '🛵' };
const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
  confirmed: { bg: '#43e97b22', color: 'var(--accent3)' },
  completed: { bg: '#6c63ff22', color: 'var(--accent)' },
  pending: { bg: '#f7971e22', color: 'var(--accent4)' },
  cancelled: { bg: '#ff658422', color: 'var(--accent2)' },
};

export default function TripsPage() {
  const navigate = useNavigate();
  const { setParams } = useSearchStore();
  const { data: bookings = [], isLoading } = useBookings();
  const [activeFilter, setActiveFilter] = useState(0);
  const [receiptBooking, setReceiptBooking] = useState<Booking | null>(null);
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handleDownload = (booking: Booking) => {
    const filename = downloadReceipt(booking);
    showToast(`Receipt saved: ${filename}`);
  };

  const handleRebook = (booking: Booking) => {
    setParams({ from: booking.from, to: booking.to, mode: booking.mode as any, date: '', passengers: 1 });
    navigate('/results');
  };

  return (
    <div className="page-container relative">
      {/* Header */}
      <div
        className="py-8 px-6"
        style={{ background: 'linear-gradient(180deg, #0f0f1e 0%, var(--bg) 100%)' }}
      >
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display text-3xl font-bold" style={{ letterSpacing: '-0.8px' }}>My Trips</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text2)' }}>All your booking history</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 pb-12">
        {/* Date filter chips */}
        <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar pb-1">
          {DATE_FILTERS.map((f, i) => (
            <button
              key={f}
              onClick={() => setActiveFilter(i)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0"
              style={
                activeFilter === i
                  ? { background: '#6c63ff22', border: '1px solid var(--accent)', color: 'var(--accent)' }
                  : { background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text2)' }
              }
            >
              {f}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-28 rounded-2xl animate-pulse" style={{ background: 'var(--surface)' }} />
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🗺️</div>
            <h3 className="font-syne text-xl font-bold mb-2">No trips yet</h3>
            <p className="text-sm mb-6" style={{ color: 'var(--text2)' }}>Your booking history will appear here</p>
            <button className="btn-primary" style={{ width: 'auto', display: 'inline-block', padding: '12px 28px' }}
              onClick={() => navigate('/')}>Book your first trip</button>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking, i) => {
              const sc = STATUS_COLORS[booking.status] || STATUS_COLORS.pending;
              return (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-2xl overflow-hidden"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                >
                  <div className="p-4">
                    <div className="flex items-start gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                        style={{ background: 'var(--surface2)' }}
                      >
                        {MODE_ICON[booking.mode] || '🚀'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-syne text-sm font-bold">
                            {booking.from} → {booking.to}
                          </span>
                          <span
                            className="px-2 py-0.5 rounded-full text-xs font-bold capitalize"
                            style={{ background: sc.bg, color: sc.color }}
                          >
                            {booking.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-xs" style={{ color: 'var(--text2)' }}>
                          <span>{booking.date}</span>
                          <span>·</span>
                          <span>{booking.provider}</span>
                          <span>·</span>
                          <span className="font-semibold" style={{ color: 'var(--text)' }}>₹{booking.amount?.toLocaleString()}</span>
                        </div>
                        <div className="text-xs mt-0.5" style={{ color: 'var(--text2)' }}>Booking ID: {booking.id}</div>
                      </div>
                    </div>

                    {/* Action strip */}
                    <div
                      className="flex items-center gap-2 mt-4 pt-3"
                      style={{ borderTop: '1px solid var(--border)' }}
                    >
                      <button
                        onClick={() => setReceiptBooking(booking)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium transition-all hover:opacity-80"
                        style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text2)' }}
                      >
                        <Eye size={12} /> View
                      </button>
                      <button
                        onClick={() => handleDownload(booking)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium transition-all hover:opacity-80"
                        style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text2)' }}
                      >
                        <Download size={12} /> Receipt
                      </button>
                      <button
                        onClick={() => handleRebook(booking)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium transition-all hover:opacity-80"
                        style={{ background: '#6c63ff11', border: '1px solid #6c63ff33', color: 'var(--accent)' }}
                      >
                        <RotateCcw size={12} /> Rebook
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Receipt modal (bottom sheet) */}
      <AnimatePresence>
        {receiptBooking && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
              onClick={() => setReceiptBooking(null)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl p-6 overflow-y-auto"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)', maxHeight: '85vh' }}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-syne font-bold text-lg">Ticket</h3>
                <button
                  onClick={() => setReceiptBooking(null)}
                  className="p-2 rounded-xl transition-all hover:opacity-70"
                  style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text2)' }}
                >
                  <X size={14} />
                </button>
              </div>
              <TicketCard booking={receiptBooking} />
              <button
                onClick={() => { handleDownload(receiptBooking); setReceiptBooking(null); }}
                className="btn-primary mt-4 flex items-center justify-center gap-2"
              >
                <Download size={15} /> Download Receipt
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Toast */}
      {toastMsg && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium z-50"
          style={{
            background: 'linear-gradient(135deg, #1a2e1a, #1c1c28)',
            border: '1px solid #43e97b44',
            boxShadow: '0 8px 32px #00000066',
            color: 'var(--text)',
            whiteSpace: 'nowrap',
          }}
        >
          <span className="text-xl">✅</span>
          {toastMsg}
        </motion.div>
      )}
    </div>
  );
}
