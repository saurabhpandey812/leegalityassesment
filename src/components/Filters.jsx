import { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  toggleBrand,
  toggleCategory,
  applyPriceRange,
  resetFilters,
} from '../store/filtersSlice';
import { useSidebar } from '../context/SidebarContext';
import FilterSection from './FilterSection';
import FilterCheckboxList from './FilterCheckboxList';
import SelectedFilterChips from './SelectedFilterChips';
import { SearchIcon } from './icons/NavIcons';

function matchesFilter(text, query) {
  return text.toLowerCase().includes(query.toLowerCase());
}

function InlineSearch({ placeholder, value, onChange }) {
  return (
    <div className="fk-inline-search">
      <SearchIcon />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button type="button" onClick={() => onChange('')} aria-label="Clear">
          ✕
        </button>
      )}
    </div>
  );
}

export default function Filters() {
  const dispatch = useDispatch();
  const { open } = useSidebar();
  const { minPrice, maxPrice, selectedBrands, selectedCategories } = useSelector(
    (state) => state.filters
  );
  const { categories, brands } = useSelector((state) => state.products);

  const [categorySearch, setCategorySearch] = useState('');
  const [brandSearch, setBrandSearch] = useState('');
  const [draftMin, setDraftMin] = useState(minPrice);
  const [draftMax, setDraftMax] = useState(maxPrice);

  useEffect(() => {
    setDraftMin(minPrice);
    setDraftMax(maxPrice);
  }, [minPrice, maxPrice]);

  const filteredCategories = useMemo(() => {
    if (!categorySearch.trim()) return categories;
    return categories.filter((cat) => {
      const name = typeof cat === 'string' ? cat : cat.name;
      const slug = typeof cat === 'string' ? cat : cat.slug;
      return matchesFilter(name, categorySearch) || matchesFilter(slug, categorySearch);
    });
  }, [categories, categorySearch]);

  const filteredBrands = useMemo(() => {
    if (!brandSearch.trim()) return brands;
    return brands.filter((brand) => matchesFilter(brand, brandSearch));
  }, [brands, brandSearch]);

  const handleApplyPrice = () => {
    dispatch(applyPriceRange({ minPrice: draftMin, maxPrice: draftMax }));
  };

  const handleReset = () => {
    dispatch(resetFilters());
    setCategorySearch('');
    setBrandSearch('');
    setDraftMin('');
    setDraftMax('');
  };

  const getCategoryKey = (cat) => (typeof cat === 'string' ? cat : cat.slug);
  const getCategoryLabel = (cat) => (typeof cat === 'string' ? cat : cat.name);

  return (
    <aside className={`filter-sidebar ${open ? 'open' : 'closed'}`}>
      <div className="fk-filters-header">
        <h2>Filters</h2>
        <button type="button" className="fk-clear-btn" onClick={handleReset}>
          CLEAR ALL
        </button>
      </div>

      <SelectedFilterChips
        onPriceClear={() => {
          setDraftMin('');
          setDraftMax('');
        }}
      />

      <div className="filter-sidebar-body">
        <FilterSection title="CATEGORIES">
          {categories.length > 8 && (
            <InlineSearch
              placeholder="Search category"
              value={categorySearch}
              onChange={setCategorySearch}
            />
          )}
          {categories.length === 0 ? (
            <p className="filter-empty">Loading...</p>
          ) : (
            <FilterCheckboxList
              items={filteredCategories}
              selected={selectedCategories}
              onToggle={(slug) => dispatch(toggleCategory(slug))}
              getKey={getCategoryKey}
              getLabel={getCategoryLabel}
            />
          )}
        </FilterSection>

        <FilterSection title="PRICE">
          <div className="fk-price-row">
            <input
              type="number"
              placeholder="Min"
              min="0"
              value={draftMin}
              onChange={(e) => setDraftMin(e.target.value)}
              aria-label="Minimum price"
            />
            <span>to</span>
            <input
              type="number"
              placeholder="Max"
              min="0"
              value={draftMax}
              onChange={(e) => setDraftMax(e.target.value)}
              aria-label="Maximum price"
            />
          </div>
          <button type="button" className="fk-apply-btn" onClick={handleApplyPrice}>
            Apply
          </button>
        </FilterSection>

        <FilterSection title="BRAND">
          <InlineSearch
            placeholder="Search Brand"
            value={brandSearch}
            onChange={setBrandSearch}
          />
          {brands.length === 0 ? (
            <p className="filter-empty">No brands available</p>
          ) : (
            <FilterCheckboxList
              items={filteredBrands}
              selected={selectedBrands}
              onToggle={(brand) => dispatch(toggleBrand(brand))}
              getKey={(b) => b}
              getLabel={(b) => b}
            />
          )}
        </FilterSection>
      </div>
    </aside>
  );
}
