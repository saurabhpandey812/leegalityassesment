import { useDispatch, useSelector } from 'react-redux';
import { setPage } from '../store/filtersSlice';

const MAX_VISIBLE_PAGES = 5;

function getVisiblePages(currentPage, totalPages) {
  if (totalPages <= MAX_VISIBLE_PAGES) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  let start = Math.max(1, currentPage - 2);
  let end = Math.min(totalPages, start + MAX_VISIBLE_PAGES - 1);

  if (end - start + 1 < MAX_VISIBLE_PAGES) {
    start = Math.max(1, end - MAX_VISIBLE_PAGES + 1);
  }

  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

export default function Pagination({ totalItems, itemsPerPage = 12 }) {
  const dispatch = useDispatch();
  const currentPage = useSelector((state) => state.filters.page);
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (totalPages <= 1) return null;

  const visiblePages = getVisiblePages(currentPage, totalPages);

  return (
    <nav className="pagination" aria-label="Product pagination">
      <button
        type="button"
        className="pagination-nav-btn"
        disabled={currentPage === 1}
        onClick={() => dispatch(setPage(currentPage - 1))}
      >
        ← Previous
      </button>

      <div className="pagination-pages">
        {visiblePages.map((page) => (
          <button
            key={page}
            type="button"
            className={`pagination-page-btn ${page === currentPage ? 'active' : ''}`}
            onClick={() => dispatch(setPage(page))}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="pagination-nav-btn"
        disabled={currentPage === totalPages}
        onClick={() => dispatch(setPage(currentPage + 1))}
      >
        Next →
      </button>
    </nav>
  );
}
