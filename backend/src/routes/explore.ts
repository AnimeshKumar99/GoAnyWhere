import { Router, Request, Response } from 'express';
import { destinations, deals } from '../data/explore';

const router = Router();

// GET /api/explore/destinations
router.get('/destinations', (_req: Request, res: Response) => {
  res.json(destinations);
});

// GET /api/explore/destinations/:slug
router.get('/destinations/:slug', (req: Request, res: Response): void => {
  const dest = destinations.find((d) => d.slug === req.params.slug);
  if (!dest) { res.status(404).json({ error: 'Destination not found' }); return; }
  res.json(dest);
});

// GET /api/explore/deals
router.get('/deals', (_req: Request, res: Response) => {
  res.json(deals);
});

export default router;
