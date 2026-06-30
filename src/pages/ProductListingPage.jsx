import { useEffect, useMemo, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadCategories, loadProductsForListing } from '../store/productsSlice';
import { setPage } from '../store/filtersSlice';
import { useDebounce } from '../hooks/useDebounce';
import { useSidebar } from '../context/SidebarContext';
import { applyClientFilters, paginateItems } from '../utils/filterProducts';
import Filters from '../components/Filters';
import ProductGrid from '../components/ProductGrid';
import Pagination from '../components/Pagination';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const ITEMS_PER_PAGE = 12;

export default function ProductListingPage() {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);
  const filters = useSelector((state) => state.filters);
  const debouncedSearch = useDebounce(filters.searchQuery, 500);
  const prevDebouncedRef = useRef(debouncedSearch);
  const { open: sidebarOpen, close: closeSidebar } = useSidebar();

  useEffect(() => {
    dispatch(loadCategories());
  }, [dispatch]);

  useEffect(() => {
    if (prevDebouncedRef.current !== debouncedSearch) {
      dispatch(setPage(1));
      prevDebouncedRef.current = debouncedSearch;
    }
    dispatch(
      loadProductsForListing({
        selectedCategories: filters.selectedCategories,
        searchQuery: debouncedSearch,
      })
    );
  }, [dispatch, filters.selectedCategories, debouncedSearch]);

  const filteredProducts = useMemo(
    () =>
      applyClientFilters(products, {
        minPrice: filters.minPrice,
        maxPrice: filters.maxPrice,
        selectedBrands: filters.selectedBrands,
        selectedCategories: debouncedSearch.trim() ? filters.selectedCategories : [],
      }),
    [
      products,
      filters.minPrice,
      filters.maxPrice,
      filters.selectedBrands,
      filters.selectedCategories,
      debouncedSearch,
    ]
  );

  const paginatedProducts = useMemo(
    () => paginateItems(filteredProducts, filters.page, ITEMS_PER_PAGE),
    [filteredProducts, filters.page]
  );

  const handleRetry = () => {
    dispatch(
      loadProductsForListing({
        selectedCategories: filters.selectedCategories,
        searchQuery: debouncedSearch,
      })
    );
  };

  return (
    <div className="listing-page">
      {sidebarOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          onClick={closeSidebar}
          aria-label="Close filters"
        />
      )}

      <Filters />

      <main className="listing-main">
        {!loading && !error && (
          <p className="results-count">
            Showing {paginatedProducts.length} of {filteredProducts.length} products
          </p>
        )}

        {loading && <LoadingSpinner />}

        {error && !loading && <ErrorMessage message={error} onRetry={handleRetry} />}

        {!loading && !error && (
          <>
            <ProductGrid products={paginatedProducts} />
            <Pagination totalItems={filteredProducts.length} itemsPerPage={ITEMS_PER_PAGE} />
          </>
        )}
      </main>
    </div>
  );
}
