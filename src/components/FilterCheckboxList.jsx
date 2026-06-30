import { useState } from 'react';

const DEFAULT_VISIBLE = 5;

export default function FilterCheckboxList({ items, selected, onToggle, getKey, getLabel }) {
  const [showAll, setShowAll] = useState(false);

  if (items.length === 0) {
    return <p className="filter-empty">No options found</p>;
  }

  const visibleItems = showAll ? items : items.slice(0, DEFAULT_VISIBLE);
  const hiddenCount = items.length - DEFAULT_VISIBLE;

  return (
    <>
      <ul className="fk-checkbox-list">
        {visibleItems.map((item) => {
          const key = getKey(item);
          const label = getLabel(item);
          const checked = selected.includes(key);

          return (
            <li key={key}>
              <label className="fk-checkbox">
                <input type="checkbox" checked={checked} onChange={() => onToggle(key)} />
                <span className="fk-checkbox-box" />
                <span className="fk-checkbox-label">{label}</span>
              </label>
            </li>
          );
        })}
      </ul>

      {hiddenCount > 0 && (
        <button
          type="button"
          className="fk-show-more"
          onClick={() => setShowAll((v) => !v)}
        >
          {showAll ? 'View Less' : `${hiddenCount} MORE`}
        </button>
      )}
    </>
  );
}
