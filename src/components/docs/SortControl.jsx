const SORT_OPTIONS = [
  { value: 'Date desc', label: 'Newest first' },
  { value: 'Date asc', label: 'Oldest first' },
];

export default function SortControl({ value, onChange }) {
  return (
    <select
      className="sort-select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Sort documents"
    >
      {SORT_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
