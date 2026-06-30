import { createContext, useContext, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { restoreFilters } from '../store/filtersSlice';

const FilterContext = createContext(null);

export function FilterProvider({ children }) {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.filters);

  const saveFiltersSnapshot = useCallback(() => {
    sessionStorage.setItem('productFilters', JSON.stringify(filters));
  }, [filters]);

  const restoreFiltersSnapshot = useCallback(() => {
    const saved = sessionStorage.getItem('productFilters');
    if (saved) {
      try {
        dispatch(restoreFilters(JSON.parse(saved)));
      } catch {
        sessionStorage.removeItem('productFilters');
      }
    }
  }, [dispatch]);

  return (
    <FilterContext.Provider value={{ saveFiltersSnapshot, restoreFiltersSnapshot, filters }}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilterContext() {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilterContext must be used within FilterProvider');
  }
  return context;
}
