import { Router, Request, Response } from 'express';
import { generateSearchResults, resolveDisplayName, CITY_SUGGESTIONS } from '../data/cities';
import { enrichFlightsWithAmadeus } from '../services/amadeus';

const router = Router();

// GET /api/search?from=&to=&date=&mode=&passengers=
router.get('/', async (req: Request, res: Response): Promise<void> => {
  const { from, to, date, mode, passengers } = req.query as Record<string, string>;

  if (!from || !to) {
    res.status(400).json({ error: 'from and to are required' });
    return;
  }

  try {
    // Generate dynamic results based on real city distances
    let results = generateSearchResults(from, to, date || '', mode || 'all');

    // If Amadeus keys are set, enrich flights with live prices (falls back silently)
    results = await enrichFlightsWithAmadeus(
      from, to, date || '',
      parseInt(passengers || '1'),
      results,
    );

    res.json({
      from: resolveDisplayName(from),
      to: resolveDisplayName(to),
      results,
      total: results.length,
    });
  } catch (err: any) {
    console.error('Search error:', err);
    res.status(500).json({ error: 'Search failed', message: err.message });
  }
});

// GET /api/search/popular
router.get('/popular', (_req: Request, res: Response) => {
  const routes = [
    { from: 'Mumbai', to: 'Pune',      icon: '🚂', tag: 'Most booked',   fare: 350  },
    { from: 'Delhi',  to: 'Agra',      icon: '🚗', tag: 'Weekend trip',  fare: 800  },
    { from: 'Delhi',  to: 'Jaipur',    icon: '🚌', tag: 'Heritage trail', fare: 450 },
    { from: 'Mumbai', to: 'Goa',       icon: '✈️', tag: 'Beach escape',  fare: 2800 },
    { from: 'Delhi',  to: 'Shimla',    icon: '🚂', tag: 'Hill station',  fare: 680  },
    { from: 'Bangalore', to: 'Coorg',  icon: '🚗', tag: 'Nature retreat', fare: 1200 },
    { from: 'Chennai', to: 'Ooty',     icon: '🚌', tag: 'Scenic drive',  fare: 380  },
    { from: 'Hyderabad', to: 'Goa',    icon: '✈️', tag: 'Party capital', fare: 3200 },
  ];
  res.json(routes);
});

// GET /api/search/suggestions?q=
router.get('/suggestions', (req: Request, res: Response) => {
  const { q } = req.query as { q: string };
  const filtered = q
    ? CITY_SUGGESTIONS.filter((c) => c.toLowerCase().startsWith(q.toLowerCase())).slice(0, 10)
    : CITY_SUGGESTIONS.slice(0, 10);
  res.json(filtered);
});

export default router;
