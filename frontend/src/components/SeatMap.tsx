interface Props {
  selectedSeat: string;
  onSelect: (seat: string) => void;
}

type SeatState = 'available' | 'taken' | 'selected' | 'aisle';

interface SeatDef {
  id: string;
  state: SeatState;
}

function generateSeats(selected: string): SeatDef[][] {
  const takenSeats = ['A1', 'A2', 'B1', 'C4', 'D2'];
  const rows = ['A', 'B', 'C', 'D', 'E'];
  return rows.map((row) => [
    { id: `${row}1`, state: takenSeats.includes(`${row}1`) ? 'taken' : `${row}1` === selected ? 'selected' : 'available' },
    { id: `${row}2`, state: takenSeats.includes(`${row}2`) ? 'taken' : `${row}2` === selected ? 'selected' : 'available' },
    { id: 'aisle', state: 'aisle' as SeatState },
    { id: `${row}3`, state: takenSeats.includes(`${row}3`) ? 'taken' : `${row}3` === selected ? 'selected' : 'available' },
    { id: `${row}4`, state: takenSeats.includes(`${row}4`) ? 'taken' : `${row}4` === selected ? 'selected' : 'available' },
  ]);
}

export default function SeatMap({ selectedSeat, onSelect }: Props) {
  const rows = generateSeats(selectedSeat);

  const seatStyle = (state: SeatState, id: string): React.CSSProperties => {
    if (state === 'aisle') return { background: 'transparent', border: 'none', cursor: 'default' };
    if (state === 'taken') return { background: 'var(--surface2)', border: '1px solid transparent', cursor: 'default', opacity: 0.4 };
    if (id === selectedSeat) return { background: 'var(--accent)', border: '1px solid var(--accent)', color: 'white' };
    return { background: 'transparent', border: '1px solid var(--border)', cursor: 'pointer', color: 'var(--text2)' };
  };

  return (
    <div>
      {/* Legend */}
      <div className="flex gap-4 mb-4">
        {[
          { style: { background: 'var(--surface2)', border: '1px solid transparent', opacity: 0.4 }, label: 'Taken' },
          { style: { background: 'transparent', border: '1px solid var(--border)' }, label: 'Available' },
          { style: { background: 'var(--accent)', border: '1px solid var(--accent)' }, label: 'Selected' },
        ].map(({ style, label }) => (
          <div key={label} className="flex items-center gap-2 text-xs" style={{ color: 'var(--text2)' }}>
            <div className="w-4 h-4 rounded" style={style as React.CSSProperties} />
            {label}
          </div>
        ))}
      </div>

      {/* Column headers */}
      <div className="grid mb-2" style={{ gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px' }}>
        {['1', '2', '', '3', '4'].map((h, i) => (
          <div key={i} className="text-center text-xs font-bold" style={{ color: 'var(--text3)' }}>{h}</div>
        ))}
      </div>

      {/* Seat grid */}
      <div className="space-y-1.5">
        {rows.map((row, ri) => (
          <div key={ri} className="grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px' }}>
            {row.map((seat, si) => (
              <button
                key={`${ri}-${si}`}
                disabled={seat.state === 'taken' || seat.state === 'aisle'}
                onClick={() => seat.state === 'available' && onSelect(seat.id)}
                className="rounded-lg text-xs flex items-center justify-center font-medium transition-all"
                style={{ ...seatStyle(seat.state, seat.id), aspectRatio: '1', fontSize: '9px' }}
              >
                {seat.state !== 'aisle' ? seat.id : ''}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
