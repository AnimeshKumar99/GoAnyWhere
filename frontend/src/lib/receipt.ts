import { Booking } from '../types';

export function downloadReceipt(booking: Booking) {
  const routeSlug = `${booking.from}_${booking.to}`.replace(/[^a-zA-Z0-9]/g, '_');
  const filename = `${booking.id}_${routeSlug}.txt`;

  const lines = [
    '╔═══════════════════════════════════════════╗',
    '║           GoAnywhere Travel Receipt        ║',
    '╚═══════════════════════════════════════════╝',
    '',
    `  Booking ID   : ${booking.id}`,
    `  Route        : ${booking.from} → ${booking.to}`,
    `  Date         : ${new Date(booking.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`,
    `  Mode         : ${booking.provider}`,
    `  Seat         : ${booking.seat}`,
    `  Passenger    : 1 Adult`,
    `  Payment      : Visa ••••4242`,
    '',
    '  ─────────────────────────────────────────',
    `  Amount Paid  : ₹${booking.amount.toLocaleString()}  (GST incl. ₹${booking.gst})`,
    '  Status       : ✓ PAID & CONFIRMED',
    '  ─────────────────────────────────────────',
    '',
    '  Issued by : GoAnywhere Travel Pvt Ltd',
    '  GST No.   : 27AABCG1234F1ZX',
    '  Support   : support@goanywhere.in',
    '',
    '  Thank you for travelling with GoAnywhere!',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return filename;
}
