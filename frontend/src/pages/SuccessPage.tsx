import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, Share2, MapPin } from 'lucide-react';
import TicketCard from '../components/TicketCard';
import { useBookingStore } from '../store/bookingStore';
import { downloadReceipt } from '../lib/receipt';

export default function SuccessPage() {
  const navigate = useNavigate();
  const { confirmedBooking } = useBookingStore();
  const [toastMsg, setToastMsg] = useState('');

  if (!confirmedBooking) {
    return (
      <div className="page-container flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="text-5xl mb-4">✓</div>
          <h3 className="font-syne text-xl font-bold mb-2">No booking found</h3>
          <Link to="/" className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '12px 24px' }}>Go home</Link>
        </div>
      </div>
    );
  }

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handleDownload = () => {
    const filename = downloadReceipt(confirmedBooking);
    showToast(`Receipt saved: ${filename}`);
  };

  const handleShare = async () => {
    const text = `My booking: ${confirmedBooking.from} → ${confirmedBooking.to} on ${confirmedBooking.date}. Booking ID: ${confirmedBooking.id}`;
    if (navigator.share) {
      await navigator.share({ title: 'GoAnywhere Ticket', text });
    } else {
      await navigator.clipboard.writeText(text);
      showToast('Booking details copied to clipboard!');
    }
  };

  return (
    <div className="page-container relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, #43e97b18, transparent 70%)', top: '20%', left: '50%', transform: 'translateX(-50%)' }}
      />

      <div className="max-w-lg mx-auto px-6 py-12 relative">
        {/* Success icon */}
        <motion.div
          className="flex flex-col items-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 15, stiffness: 300, delay: 0.1 }}
            className="w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-5"
            style={{
              background: 'linear-gradient(135deg, var(--accent3), #00b09b)',
              boxShadow: '0 20px 60px #43e97b44',
            }}
          >
            ✓
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-display text-3xl font-bold text-center mb-2"
            style={{ letterSpacing: '-1px' }}
          >
            Booking Confirmed!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-sm text-center"
            style={{ color: 'var(--text2)' }}
          >
            Your ticket is ready. Have a great trip! 🎉
          </motion.p>
        </motion.div>

        {/* Ticket */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mb-6">
          <TicketCard booking={confirmedBooking} />
        </motion.div>

        {/* Action buttons */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <button className="btn-secondary flex items-center justify-center gap-2" onClick={handleShare}>
              <Share2 size={15} /> Share
            </button>
            <button
              className="flex items-center justify-center gap-2 py-3 rounded-2xl font-medium text-sm transition-all hover:opacity-80"
              style={{ border: '1px solid var(--accent)', color: 'var(--accent)', background: '#6c63ff11' }}
              onClick={() => navigate(`/tracking/${confirmedBooking.id}`)}
            >
              <MapPin size={15} /> Track →
            </button>
          </div>

          <button
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-medium text-sm transition-all hover:opacity-80"
            style={{ border: '1.5px solid #43e97b55', color: 'var(--accent3)', background: '#43e97b08' }}
            onClick={handleDownload}
          >
            <Download size={15} /> Download Receipt
          </button>

          <Link
            to="/"
            className="block text-center py-3 text-sm transition-all hover:opacity-70"
            style={{ color: 'var(--text2)' }}
          >
            Back to home
          </Link>
        </motion.div>
      </div>

      {/* Toast */}
      {toastMsg && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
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
