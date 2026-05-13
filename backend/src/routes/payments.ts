import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import { BookingModel } from '../models/Booking';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { Response } from 'express';

const router = Router();

// POST /api/payments/create-intent
router.post(
  '/create-intent',
  requireAuth,
  [body('bookingId').notEmpty(), body('method').isIn(['card', 'upi', 'wallet', 'netbanking'])],
  async (req: AuthRequest, res: Response): Promise<void> => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) { res.status(400).json({ errors: errors.array() }); return; }

    const { bookingId } = req.body;
    const booking = await BookingModel.findOne({ id: bookingId });
    if (!booking) { res.status(404).json({ error: 'Booking not found' }); return; }

    // In production: call Razorpay/Stripe here
    const intentId = `pi_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    res.json({ intentId, amount: booking.amount, currency: 'INR', bookingId });
  }
);

// POST /api/payments/confirm
router.post(
  '/confirm',
  requireAuth,
  [body('intentId').notEmpty(), body('bookingId').notEmpty()],
  async (req: AuthRequest, res: Response): Promise<void> => {
    const { bookingId } = req.body;
    const booking = await BookingModel.findOne({ id: bookingId, userId: req.userId });
    if (!booking) { res.status(404).json({ error: 'Booking not found' }); return; }

    // In production: verify payment with gateway
    booking.status = 'confirmed';
    await booking.save();
    res.json({ success: true, booking });
  }
);

export default router;
