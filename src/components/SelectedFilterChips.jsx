import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  toggleBrand,
  toggleCategory,
  clearPriceRange,
} from '../store/filtersSlice';

export default function SelectedFilterChips({ onPriceClear }) {
  const dispatch = useDispatch();
  const { minPrice, maxPrice, selectedBrands, selectedCategories } = useSelector(
    (state) => state.filters
  );
  const { categories } = useSelector((state) => state.products);

  const chips = useMemo(() => {
    const items = [];

    selectedCategories.forEach((slug) => {
      const cat = categories.find((c) => (typeof c === 'string' ? c : c.slug) === slug);
      const label = typeof cat === 'string' ? cat : cat?.name ?? slug;
      items.push({
        id: `category-${slug}`,
        label,
        onRemove: () => dispatch(toggleCategory(slug)),
      });
    });

    selectedBrands.forEach((brand) => {
      items.push({
        id: `brand-${brand}`,
        label: brand,
        onRemove: () => dispatch(toggleBrand(brand)),
      });
    });

    if (minPrice !== '' || maxPrice !== '') {
      let label = '';
      if (minPrice !== '' && maxPrice !== '') label = `$${minPrice} - $${maxPrice}`;
      else if (minPrice !== '') label = `Min $${minPrice}`;
      else label = `Max $${maxPrice}`;

      items.push({
        id: 'price-range',
        label,
        onRemove: () => {
          dispatch(clearPriceRange());
          onPriceClear?.();
        },
      });
    }

    return items;
  }, [
    selectedCategories,
    selectedBrands,
    minPrice,
    maxPrice,
    categories,
    dispatch,
    onPriceClear,
  ]);

  if (chips.length === 0) return null;

  return (
    <div className="fk-selected-filters">
      {chips.map((chip) => (
        <span key={chip.id} className="fk-filter-chip">
          <button
            type="button"
            className="fk-chip-remove"
            onClick={chip.onRemove}
            aria-label={`Remove ${chip.label} filter`}
          >
            ✕
          </button>
          <span className="fk-chip-label">{chip.label}</span>
        </span>
      ))}
    </div>
  );
}
