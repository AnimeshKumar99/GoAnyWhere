import { Booking } from '../types';

interface Props {
  booking: Booking;
}

export default function TicketCard({ booking }: Props) {
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}
    >
      {/* Header */}
      <div
        className="p-4 flex items-center gap-3"
        style={{ background: 'linear-gradient(135deg, #6c63ff22, #a855f722)', borderBottom: '1px solid var(--border)' }}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-base"
          style={{ background: 'linear-gradient(135deg, var(--accent), #a855f7)' }}
        >
          ✈
        </div>
        <div className="flex-1">
          <div className="font-display text-sm font-bold">
            Go<span style={{ color: 'var(--accent)' }}>Anywhere</span>
          </div>
          <div className="text-xs mt-0.5" style={{ color: 'var(--text2)' }}>Official E-Ticket</div>
        </div>
        <div
          className="px-2.5 py-1 rounded-full text-xs font-bold"
          style={{ background: '#43e97b22', color: 'var(--accent3)', border: '1px solid #43e97b44' }}
        >
          ✓ CONFIRMED
        </div>
      </div>

      {/* Route */}
      <div className="p-5 flex items-center gap-4" style={{ borderBottom: '1px dashed var(--border)' }}>
        <div className="text-center">
          <div className="font-display text-2xl font-bold">{booking.fromCode}</div>
          <div className="text-xs mt-1" style={{ color: 'var(--text2)' }}>{booking.from}</div>
        </div>
        <div className="flex-1 flex items-center gap-2">
          <div className="flex-1 h-px" style={{ background: 'repeating-linear-gradient(90deg, var(--border) 0, var(--border) 4px, transparent 4px, transparent 8px)' }} />
          <span className="text-xl">
            {booking.mode === 'train' ? '🚂' : booking.mode === 'cab' ? '🚗' : booking.mode === 'bus' ? '🚌' : booking.mode === 'flight' ? '✈️' : '🛵'}
          </span>
          <div className="flex-1 h-px" style={{ background: 'repeating-linear-gradient(90deg, var(--border) 0, var(--border) 4px, transparent 4px, transparent 8px)' }} />
        </div>
        <div className="text-center">
          <div className="font-display text-2xl font-bold">{booking.toCode}</div>
          <div className="text-xs mt-1" style={{ color: 'var(--text2)' }}>{booking.to}</div>
        </div>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-2 gap-3 p-5" style={{ borderBottom: '1px dashed var(--border)' }}>
        {[
          { label: 'Date', value: new Date(booking.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) },
          { label: 'Seat', value: booking.seat },
          { label: 'Mode', value: booking.provider },
          { label: 'Passengers', value: `${booking.passengers} Adult` },
        ].map(({ label, value }) => (
          <div key={label}>
            <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text2)' }}>{label}</div>
            <div className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Amount row */}
      <div className="flex items-center justify-between p-5" style={{ borderBottom: '1px dashed var(--border)' }}>
        <div>
          <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text2)' }}>Amount Paid</div>
          <div className="font-display text-2xl font-bold" style={{ color: 'var(--accent3)' }}>
            ₹{booking.amount.toLocaleString()}
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text2)' }}>GST Included</div>
          <div className="text-sm" style={{ color: 'var(--text2)' }}>₹{booking.gst}</div>
        </div>
      </div>

      {/* Booking ID + QR */}
      <div className="p-5 flex items-center justify-between">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text2)' }}>Booking ID</div>
          <div className="font-mono text-sm font-bold" style={{ color: 'var(--text)' }}>{booking.id}</div>
        </div>
        {/* Minimal QR placeholder */}
        <div className="w-16 h-16 rounded-xl overflow-hidden" style={{ background: 'white', padding: '4px' }}>
          <svg viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
            <path fill="#000" d="M0 0h7v7H0zm8 0h1v1H8zm2 0h1v1h-1zm4 0h7v7h-7zM1 1v5h5V1zm1 1h3v3H2zm11 0v3h3V2zm-4 1h1v1H9zm2 0h1v1h-1zM0 8h1v1H0zm2 0h3v1H2zm4 0h1v1H6zm2 0h2v2H8zm3 0h1v1h-1zm2 0h1v2h-1zm2 0h4v1h-4zM0 14h7v7H0zm1 1v5h5v-5zm1 1h3v3H2zm8-1h1v1h-1zm2 0h2v1h-2zm1 1h1v1h-1zm-3 1h1v1h-1zm2 0h2v2h-2zm2 1h2v1h-2zm-5 1h2v1h-2zm3 0h1v2h-1zm2 0h2v2h-2z"/>
          </svg>
        </div>
      </div>
    </div>
  );
}
