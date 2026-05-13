import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';

import authRouter from './routes/auth';
import searchRouter from './routes/search';
import bookingsRouter from './routes/bookings';
import exploreRouter from './routes/explore';
import profileRouter from './routes/profile';
import paymentsRouter from './routes/payments';
import trackingRouter from './routes/tracking';

const app = express();
const httpServer = createServer(app);

const io = new SocketIOServer(httpServer, {
  cors: { origin: 'http://localhost:5173', methods: ['GET', 'POST'] },
});

app.use(helmet());
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// Routes
app.use('/api/auth', authRouter);
app.use('/api/search', searchRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/explore', exploreRouter);
app.use('/api/profile', profileRouter);
app.use('/api/payments', paymentsRouter);
app.use('/api/tracking', trackingRouter);

app.get('/api/health', (_req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

// Socket.io — live vehicle tracking
io.on('connection', (socket) => {
  socket.on('track:join', (bookingId: string) => {
    socket.join(`tracking:${bookingId}`);
    // Simulate vehicle movement
    let step = 0;
    const waypoints = [
      { lat: 18.9398, lng: 72.8355, label: 'Mumbai CSMT' },
      { lat: 18.7526, lng: 73.4073, label: 'Lonavala' },
      { lat: 18.5204, lng: 73.8567, label: 'Pune Junction' },
    ];
    const interval = setInterval(() => {
      const from = waypoints[Math.min(step, waypoints.length - 2)];
      const to = waypoints[Math.min(step + 1, waypoints.length - 1)];
      const progress = (Date.now() % 5000) / 5000;
      const lat = from.lat + (to.lat - from.lat) * progress;
      const lng = from.lng + (to.lng - from.lng) * progress;
      io.to(`tracking:${bookingId}`).emit('track:update', { lat, lng, step, label: to.label });
      step = (step + 1) % (waypoints.length - 1);
    }, 3000);

    socket.on('disconnect', () => clearInterval(interval));
  });
});

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`GoAnywhere backend running on http://localhost:${PORT}`);
});

// Global error handler — prevents any single route error from crashing the server
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[ERROR]', err?.message || err);
  res.status(500).json({ error: 'Internal server error', message: err?.message });
});

process.on('uncaughtException', (err) => console.error('[uncaughtException]', err));
process.on('unhandledRejection', (reason) => console.error('[unhandledRejection]', reason));

export { io };