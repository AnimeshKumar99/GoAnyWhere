import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import { useTracking } from '../hooks/useBookings';

// Fix leaflet default icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const vehicleIcon = L.divIcon({
  html: '<div style="width:40px;height:40px;border-radius:50%;background:#13131a;border:2px solid #43e97b;display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:0 4px 16px #43e97b44;">🚂</div>',
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  className: '',
});

const pinIcon = (color: string, emoji: string) => L.divIcon({
  html: `<div style="width:32px;height:32px;border-radius:50%;background:${color};display:flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 4px 12px ${color}88;">
    ${emoji}
  </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  className: '',
});

export default function TrackingPage() {
  const { bookingId } = useParams();
  const { data: tracking, isLoading } = useTracking(bookingId);

  if (isLoading) {
    return (
      <div className="page-container flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-bounce">📍</div>
          <p style={{ color: 'var(--text2)' }}>Loading live tracking…</p>
        </div>
      </div>
    );
  }

  if (!tracking) {
    return (
      <div className="page-container flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="text-5xl mb-4">📍</div>
          <h3 className="font-syne text-xl font-bold mb-2">Tracking not available</h3>
          <Link to="/" className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '12px 24px' }}>Go home</Link>
        </div>
      </div>
    );
  }

  const center: [number, number] = [tracking.vehicle.lat, tracking.vehicle.lng];
  const fromPos: [number, number] = [tracking.from.lat, tracking.from.lng];
  const toPos: [number, number] = [tracking.to.lat, tracking.to.lng];

  return (
    <div className="page-container">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/" className="p-2 rounded-xl transition-all hover:opacity-70" style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text)' }}>
            ←
          </Link>
          <div>
            <h1 className="font-display text-2xl font-bold" style={{ letterSpacing: '-0.5px' }}>
              {tracking.from.name} → {tracking.to.name}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#ff4444', display: 'inline-block' }} />
              <span className="text-xs font-medium" style={{ color: '#ff6666' }}>Live Tracking</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-3xl overflow-hidden"
              style={{ height: '420px', border: '1px solid var(--border)' }}
            >
              <MapContainer center={center} zoom={9} style={{ height: '100%', width: '100%' }} zoomControl={false}>
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; OpenStreetMap'
                />
                <Polyline
                  positions={[fromPos, center, toPos]}
                  pathOptions={{ color: '#6c63ff', weight: 3, dashArray: '8 4', opacity: 0.7 }}
                />
                <Marker position={fromPos} icon={pinIcon('var(--accent)', '📍')}>
                  <Popup>{tracking.from.name}</Popup>
                </Marker>
                <Marker position={toPos} icon={pinIcon('#ff6584', '🏁')}>
                  <Popup>{tracking.to.name}</Popup>
                </Marker>
                <Marker position={center} icon={vehicleIcon}>
                  <Popup>Your vehicle is here</Popup>
                </Marker>
              </MapContainer>
            </motion.div>
          </div>

          {/* Info panel */}
          <div className="space-y-4">
            {/* ETA banner */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="rounded-2xl p-5"
              style={{ background: 'linear-gradient(135deg, #6c63ff22, #43e97b11)', border: '1px solid #6c63ff33' }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--text2)' }}>Estimated Arrival</div>
                  <div className="font-display text-4xl font-bold" style={{ color: 'var(--accent3)', letterSpacing: '-1px' }}>
                    {tracking.eta}
                  </div>
                  <div className="text-xs mt-1 flex items-center gap-1" style={{ color: 'var(--accent3)' }}>
                    ✓ On time
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-syne text-xl font-bold">{tracking.distance}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--text2)' }}>remaining</div>
                  <div className="text-sm mt-1 font-medium">{tracking.timeLeft} left</div>
                </div>
              </div>
            </motion.div>

            {/* Route steps */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl p-5"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            >
              <div className="section-label mb-4">Route Progress</div>
              <div className="space-y-3">
                {tracking.steps.map((step: any, i: number) => (
                  <div key={i}>
                    <div className="flex items-start gap-3">
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center text-sm shrink-0"
                        style={{
                          background: step.status === 'done' ? '#43e97b22' : step.status === 'current' ? '#6c63ff22' : 'var(--surface2)',
                          border: `1px solid ${step.status === 'done' ? 'var(--accent3)' : step.status === 'current' ? 'var(--accent)' : 'var(--border)'}`,
                        }}
                      >
                        {step.status === 'done' ? '✓' : step.status === 'current' ? '→' : '🏁'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div
                          className="text-sm font-medium"
                          style={{ color: step.status === 'current' ? 'var(--accent)' : 'var(--text)' }}
                        >
                          {step.name}
                        </div>
                        <div className="text-xs mt-0.5" style={{ color: 'var(--text2)' }}>{step.time}</div>
                      </div>
                    </div>
                    {i < tracking.steps.length - 1 && (
                      <div
                        className="w-0.5 h-4 ml-4 mt-1"
                        style={{ background: step.status === 'done' ? 'var(--accent3)' : 'var(--border)' }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
