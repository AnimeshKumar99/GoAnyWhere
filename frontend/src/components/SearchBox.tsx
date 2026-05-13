import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Users, ArrowLeftRight, Search } from 'lucide-react';
import { useSearchStore } from '../store/searchStore';
import { useSuggestions } from '../hooks/useSearch';
import { TransportMode } from '../types';

const MODES: { id: TransportMode; label: string; icon: string }[] = [
  { id: 'all', label: 'All', icon: '🔀' },
  { id: 'train', label: 'Train', icon: '🚂' },
  { id: 'cab', label: 'Cab', icon: '🚗' },
  { id: 'bus', label: 'Bus', icon: '🚌' },
  { id: 'flight', label: 'Flight', icon: '✈️' },
  { id: 'bike', label: 'Bike', icon: '🛵' },
];

function CityInput({
  label, value, placeholder, icon, onChange,
}: {
  label: string; value: string; placeholder: string; icon: React.ReactNode; onChange: (v: string) => void;
}) {
  const [query, setQuery] = useState(value);
  const [open, setOpen] = useState(false);
  const { data: suggestions = [] } = useSuggestions(open ? query : '');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => { setQuery(value); }, [value]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={ref} className="relative flex-1">
      <label className="block text-xs font-bold tracking-widest uppercase mb-1.5" style={{ color: 'var(--text2)' }}>
        {label}
      </label>
      <div
        className="flex items-center gap-2 px-4 py-3 rounded-xl transition-all"
        style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}
      >
        <span style={{ color: 'var(--text2)' }}>{icon}</span>
        <input
          type="text"
          value={query}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => { setQuery(e.target.value); onChange(e.target.value); setOpen(true); }}
          className="flex-1 bg-transparent outline-none text-sm font-medium"
          style={{ color: 'var(--text)' }}
        />
      </div>
      {open && suggestions.length > 0 && (
        <div
          className="absolute top-full mt-2 left-0 right-0 rounded-xl overflow-hidden z-50 shadow-2xl"
          style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}
        >
          {suggestions.map((city: string) => (
            <button
              key={city}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-left transition-all hover:opacity-80"
              style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}
              onMouseDown={() => { onChange(city); setQuery(city); setOpen(false); }}
            >
              <MapPin size={14} style={{ color: 'var(--text2)' }} />
              {city}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchBox() {
  const navigate = useNavigate();
  const { params, setParams } = useSearchStore();

  const handleSearch = () => {
    if (!params.from || !params.to) return;
    navigate(`/results?from=${encodeURIComponent(params.from)}&to=${encodeURIComponent(params.to)}&date=${params.date}&mode=${params.mode}&passengers=${params.passengers}`);
  };

  const swap = () => setParams({ from: params.to, to: params.from });

  return (
    <div
      className="rounded-2xl p-6 space-y-5"
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
    >
      {/* Mode tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setParams({ mode: m.id })}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0"
            style={
              params.mode === m.id
                ? { background: 'var(--accent)', color: 'white', border: '1px solid transparent' }
                : { background: 'var(--surface2)', color: 'var(--text2)', border: '1px solid var(--border)' }
            }
          >
            {m.icon} {m.label}
          </button>
        ))}
      </div>

      {/* Origin / Destination row */}
      <div className="flex items-end gap-3">
        <CityInput
          label="From"
          value={params.from}
          placeholder="City or station"
          icon={<MapPin size={15} />}
          onChange={(v) => setParams({ from: v })}
        />
        <button
          onClick={swap}
          className="mb-0 p-2.5 rounded-xl transition-all hover:opacity-80 shrink-0"
          style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text2)' }}
          aria-label="Swap origin and destination"
        >
          <ArrowLeftRight size={16} />
        </button>
        <CityInput
          label="To"
          value={params.to}
          placeholder="City or station"
          icon={<MapPin size={15} />}
          onChange={(v) => setParams({ to: v })}
        />
      </div>

      {/* Date + Passengers row */}
      <div className="flex gap-3">
        <div className="flex-1">
          <label className="block text-xs font-bold tracking-widest uppercase mb-1.5" style={{ color: 'var(--text2)' }}>
            Date
          </label>
          <div
            className="flex items-center gap-2 px-4 py-3 rounded-xl"
            style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}
          >
            <Calendar size={15} style={{ color: 'var(--text2)' }} />
            <input
              type="date"
              value={params.date}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setParams({ date: e.target.value })}
              className="flex-1 bg-transparent outline-none text-sm font-medium"
              style={{ color: 'var(--text)', colorScheme: 'dark' }}
            />
          </div>
        </div>

        <div className="w-32">
          <label className="block text-xs font-bold tracking-widest uppercase mb-1.5" style={{ color: 'var(--text2)' }}>
            Passengers
          </label>
          <div
            className="flex items-center gap-2 px-4 py-3 rounded-xl"
            style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}
          >
            <Users size={15} style={{ color: 'var(--text2)' }} />
            <select
              value={params.passengers}
              onChange={(e) => setParams({ passengers: parseInt(e.target.value) })}
              className="flex-1 bg-transparent outline-none text-sm font-medium"
              style={{ color: 'var(--text)', colorScheme: 'dark' }}
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n} style={{ background: 'var(--surface2)' }}>
                  {n} {n === 1 ? 'Adult' : 'Adults'}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Search button */}
      <button
        onClick={handleSearch}
        disabled={!params.from || !params.to}
        className="btn-primary flex items-center justify-center gap-2"
        style={{ opacity: !params.from || !params.to ? 0.5 : 1 }}
      >
        <Search size={18} />
        Search {params.mode !== 'all' ? MODES.find((m) => m.id === params.mode)?.icon : ''} Rides
      </button>
    </div>
  );
}
