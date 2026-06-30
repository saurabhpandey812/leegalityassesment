import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery } from '../store/filtersSlice';
import { SearchIcon } from './icons/NavIcons';

export default function NavbarSearch() {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state) => state.filters.searchQuery);

  return (
    <div className="navbar-search-bar">
      <span className="navbar-search-icon">
        <SearchIcon />
      </span>
      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        aria-label="Search all products"
      />
      {searchQuery && (
        <button
          type="button"
          className="navbar-search-clear"
          onClick={() => dispatch(setSearchQuery(''))}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}
