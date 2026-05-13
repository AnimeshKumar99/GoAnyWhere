import { Router, Request, Response } from 'express';

const router = Router();

// GET /api/tracking/:bookingId — returns current mock position
router.get('/:bookingId', (req: Request, res: Response) => {
  const { bookingId } = req.params;
  // Mock: always return a position between Mumbai and Pune
  res.json({
    bookingId,
    from: { name: 'Mumbai CSMT', code: 'MUM', lat: 18.9398, lng: 72.8355 },
    to: { name: 'Pune Junction', code: 'PUNE', lat: 18.5204, lng: 73.8567 },
    vehicle: { lat: 18.75, lng: 73.4, type: '🚂' },
    eta: '9:15 AM',
    distance: '142 km',
    timeLeft: '2h 10m',
    status: 'on-time',
    steps: [
      { name: 'Mumbai CSMT', time: 'Departed 06:00 AM', status: 'done' },
      { name: 'Lonavala', time: 'ETA 07:45 AM', status: 'current' },
      { name: 'Pune Junction', time: 'ETA 09:15 AM', status: 'upcoming' },
    ],
  });
});

export default router;
