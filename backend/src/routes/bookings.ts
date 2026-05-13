import { Router, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { bookings, addBooking } from '../data/store';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

// GET /api/bookings (authenticated)
router.get('/', requireAuth, async (req: AuthRequest, res: Response) => {
  const userBookings = bookings.filter((b) => b.userId === req.userId);
  res.json(userBookings);
});

// GET /api/bookings/:id
router.get('/:id', requireAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  const booking = bookings.find((b) => b.id === req.params.id && b.userId === req.userId);
  if (!booking) { res.status(404).json({ error: 'Booking not found' }); return; }
  res.json(booking);
});

// POST /api/bookings
router.post(
  '/',
  requireAuth,
  [
    body('from').notEmpty(),
    body('to').notEmpty(),
    body('fromCode').notEmpty(),
    body('toCode').notEmpty(),
    body('date').isISO8601(),
    body('mode').isIn(['train', 'cab', 'bus', 'flight', 'bike']),
    body('provider').notEmpty(),
    body('amount').isFloat({ min: 0 }),
    body('passengers').isInt({ min: 1 }),
  ],
  (req: AuthRequest, res: Response): void => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) { res.status(400).json({ errors: errors.array() }); return; }

    const { from, to, fromCode, toCode, date, mode, provider, seat, amount, gst, passengers } = req.body;
    const booking = addBooking({
      userId: req.userId!,
      from, to, fromCode, toCode, date, mode, provider,
      seat: seat || '—',
      amount: parseFloat(amount),
      gst: parseFloat(gst || 0),
      passengers: parseInt(passengers),
      status: 'pending',
    });
    res.status(201).json(booking);
  }
);

// PATCH /api/bookings/:id/status
router.patch('/:id/status', requireAuth, (req: AuthRequest, res: Response): void => {
  const booking = bookings.find((b) => b.id === req.params.id && b.userId === req.userId);
  if (!booking) { res.status(404).json({ error: 'Booking not found' }); return; }
  const { status } = req.body;
  if (!['confirmed', 'pending', 'cancelled'].includes(status)) {
    res.status(400).json({ error: 'Invalid status' });
    return;
  }
  booking.status = status;
  res.json(booking);
});

export default router;