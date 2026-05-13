import { Router, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { UserModel } from '../models/User';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

// GET /api/profile
router.get('/', requireAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  const user = await UserModel.findById(req.userId);
  if (!user) { res.status(404).json({ error: 'User not found' }); return; }
  const { passwordHash: _, ...safeUser } = user.toObject();
  res.json({ ...safeUser, id: user._id.toString() });
});

// PUT /api/profile
router.put(
  '/',
  requireAuth,
  [body('name').optional().trim().notEmpty(), body('phone').optional()],
  async (req: AuthRequest, res: Response): Promise<void> => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) { res.status(400).json({ errors: errors.array() }); return; }
    const user = await UserModel.findById(req.userId);
    if (!user) { res.status(404).json({ error: 'User not found' }); return; }
    if (req.body.name) user.name = req.body.name;
    if (req.body.phone) user.phone = req.body.phone;
    await user.save();
    const { passwordHash: _, ...safeUser } = user.toObject();
    res.json({ ...safeUser, id: user._id.toString() });
  }
);

export default router;
