import { useState } from 'react';

function ChevronIcon({ open }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      className={`fk-chevron ${open ? 'open' : ''}`}
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function FilterSection({ title, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="fk-filter-block">
      <button
        type="button"
        className="fk-filter-header"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="fk-filter-title">{title}</span>
        <ChevronIcon open={open} />
      </button>
      {open && <div className="fk-filter-content">{children}</div>}
    </div>
  );
}
