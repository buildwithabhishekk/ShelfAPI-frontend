import { useState, useEffect, useRef } from 'react';

const DEBOUNCE_MS = 400;

// Debounces when a *request* fires, not client-side filtering of an
// already-fetched list — "use the API" still holds, this just avoids
// firing GET /docs on every single keystroke.
export default function SearchBar({ value, onChange }) {
  const [localValue, setLocalValue] = useState(value);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const timeout = setTimeout(() => onChange(localValue), DEBOUNCE_MS);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localValue]);

  // Stays in sync if the parent resets the value externally (e.g. a future
  // "clear filters" action) without fighting the debounce above.
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  return (
    <input
      type="search"
      className="search-bar"
      placeholder="Search documents…"
      value={localValue}
      onChange={(e) => setLocalValue(e.target.value)}
      aria-label="Search documents"
    />
  );
}
