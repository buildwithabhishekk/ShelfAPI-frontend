// ASSUMPTION (contract Issue F): filter values are passed through exactly as
// written in API.md ("last 7 days", etc.) — this is the one place to update
// if the real accepted values turn out different.
const FILTER_OPTIONS = [
  { value: '', label: 'All time' },
  { value: 'last 24 hours', label: 'Last 24 hours' },
  { value: 'last 7 days', label: 'Last 7 days' },
  { value: 'last 3 months', label: 'Last 3 months' },
];

export default function FilterBar({ value, onChange }) {
  return (
    <select
      className="filter-select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Filter by date"
    >
      {FILTER_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
