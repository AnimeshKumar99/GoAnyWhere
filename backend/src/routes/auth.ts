import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { body, validationResult } from 'express-validator';
import { otpStore, getUserByPhone, getUserByEmail, addUser } from '../data/store';
import { signToken } from '../middleware/auth';

// Helper: safe user shape (no passwordHash)
const safeUser = (user: any) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  stats: user.stats,
});

const router = Router();

// POST /api/auth/send-otp
router.post(
  '/send-otp',
  [body('phone').notEmpty().withMessage('Phone number is required')],
  (req: Request, res: Response): void => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ error: errors.array()[0].msg });
      return;
    }
    const { phone } = req.body;
    const otp = '123456'; // MVP: fixed OTP. Replace with Twilio in production.
    otpStore.set(phone, { otp, expiresAt: Date.now() + 10 * 60 * 1000 });
    res.json({ message: 'OTP sent', debug_otp: otp });
  }
);

// POST /api/auth/verify-otp
router.post(
  '/verify-otp',
  [
    body('phone').notEmpty().withMessage('Phone is required'),
    body('otp').isLength({ min: 6, max: 6 }).withMessage('OTP must be 6 digits'),
  ],
  async (req: Request, res: Response): Promise<void> => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ error: errors.array()[0].msg });
      return;
    }
    const { phone, otp } = req.body;
    const record = otpStore.get(phone);
    if (!record || record.otp !== otp || Date.now() > record.expiresAt) {
      res.status(400).json({ error: 'Invalid or expired OTP' });
      return;
    }
    otpStore.delete(phone);

    let user = getUserByPhone(phone);
    if (!user) {
      user = addUser({
        name: 'New User',
        email: `${phone.replace(/\D/g, '')}@phone.goanywhere.in`,
        phone,
        passwordHash: '',
        createdAt: new Date().toISOString(),
        stats: { trips: 0, saved: 0, status: 'Bronze' },
      });
    }
    const token = signToken(user.id, user.email);
    res.json({ token, user: safeUser(user) });
  }
);

// POST /api/auth/signup
router.post(
  '/signup',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('phone').optional({ checkFalsy: true }),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  ],
  async (req: Request, res: Response): Promise<void> => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ error: errors.array().map((e: any) => e.msg).join('. ') });
      return;
    }

    const { name, email, phone, password } = req.body;

    const existing = getUserByEmail(email);
    if (existing) {
      res.status(409).json({ error: 'This email is already registered. Please sign in instead.' });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = addUser({ name, email, phone: phone || '', passwordHash, createdAt: new Date().toISOString(), stats: { trips: 0, saved: 0, status: 'Bronze' } });
    const token = signToken(user.id, user.email);
    res.status(201).json({ token, user: safeUser(user) });
  }
);

// POST /api/auth/login
router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  async (req: Request, res: Response): Promise<void> => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ error: errors.array().map((e: any) => e.msg).join('. ') });
      return;
    }

    const { email, password } = req.body;
    const user = getUserByEmail(email);

    if (!user) {
      // No account found — tell frontend to switch to signup
      res.status(404).json({
        error: 'No account found with this email. Please sign up first.',
        redirect: 'signup',
      });
      return;
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      res.status(401).json({ error: 'Incorrect password. Please try again.' });
      return;
    }

    const token = signToken(user.id, user.email);
    res.json({ token, user: safeUser(user) });
  }
);

export default router;