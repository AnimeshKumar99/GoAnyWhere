import { useNavigate } from 'react-router-dom';
import { Star, Clock, Zap } from 'lucide-react';
import { SearchResult } from '../types';
import { useSearchStore } from '../store/searchStore';
import { useBookingStore } from '../store/bookingStore';

const modeColors: Record<string, string> = {
  train: '#6c63ff22',
  cab: '#f7971e22',
  bus: '#f7971e22',
  flight: '#ff658422',
  bike: '#43e97b22',
};
const modeTextColors: Record<string, string> = {
  train: 'var(--accent)',
  cab: 'var(--accent4)',
  bus: 'var(--accent4)',
  flight: '#ff9eb5',
  bike: 'var(--accent3)',
};

interface Props {
  result: SearchResult;
}

export default function ResultCard({ result }: Props) {
  const navigate = useNavigate();
  const { params } = useSearchStore();
  const { buildFromResult } = useBookingStore();

  const handleBook = () => {
    buildFromResult(result, params.from, params.to, params.fromCode || params.from.slice(0, 3).toUpperCase(), params.toCode || params.to.slice(0, 3).toUpperCase(), params.date);
    navigate(`/booking/${result.id}`);
  };

  return (
    <div
      className="rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:scale-[1.01]"
      style={{
        background: result.isBestValue ? '#43e97b08' : 'var(--surface)',
        border: `1px solid ${result.isBestValue ? 'var(--accent3)' : 'var(--border)'}`,
      }}
      onClick={handleBook}
    >
      {/* Best value badge */}
      {result.isBestValue && (
        <div className="flex items-center gap-1.5 mb-3 badge badge-best w-fit">
          <Zap size={11} />
          Best Value
        </div>
      )}

      {/* Provider + Price row */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
            style={{ background: modeColors[result.mode] || '#6c63ff22' }}
          >
            {result.icon}
          </div>
          <div>
            <div className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{result.provider}</div>
            <div className="text-xs mt-0.5" style={{ color: 'var(--text2)' }}>{result.providerType}</div>
          </div>
        </div>
        <div className="text-right">
          <div
            className="font-display text-2xl font-bold"
            style={{ color: 'var(--text)', letterSpacing: '-0.5px' }}
          >
            ₹{result.price.toLocaleString()}
          </div>
          <div className="text-xs mt-0.5" style={{ color: 'var(--text2)' }}>{result.priceUnit}</div>
        </div>
      </div>

      {/* Time row */}
      <div className="flex items-center gap-4 mb-4">
        <div className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{result.departTime}</div>
        <div className="flex items-center gap-1 flex-1">
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
          <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--text2)' }}>
            <Clock size={11} />
            {result.duration}
          </div>
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
        </div>
        <div className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{result.arrivalTime}</div>
      </div>

      {/* Details row */}
      <div className="flex items-center gap-3 flex-wrap">
        {result.seats > 0 && (
          <span className="text-xs" style={{ color: result.seats <= 5 ? 'var(--accent3)' : 'var(--text2)' }}>
            🟢 {result.seats} seats left
          </span>
        )}
        {result.rating > 0 && (
          <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text2)' }}>
            <Star size={11} fill="currentColor" style={{ color: '#f7971e' }} />
            {result.rating}
          </span>
        )}
        {result.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-0.5 rounded-lg"
            style={{ background: 'var(--surface2)', color: 'var(--text2)', border: '1px solid var(--border)' }}
          >
            {tag}
          </span>
        ))}
        <span
          className="text-xs px-2 py-0.5 rounded-lg font-semibold ml-auto"
          style={{ background: modeColors[result.mode], color: modeTextColors[result.mode] }}
        >
          {result.icon} {result.mode.charAt(0).toUpperCase() + result.mode.slice(1)}
        </span>
      </div>
    </div>
  );
}
