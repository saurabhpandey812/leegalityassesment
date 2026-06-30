import { useState, useEffect, useMemo } from 'react';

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

export default function ProductImageGallery({ images, alt }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const galleryImages = useMemo(() => {
    if (!images?.length) return [];
    return images;
  }, [images]);

  useEffect(() => {
    setActiveIndex(0);
  }, [galleryImages]);

  if (galleryImages.length === 0) return null;

  const currentPage = activeIndex + 1;
  const totalPages = galleryImages.length;
  const visiblePages = getVisiblePages(currentPage, totalPages);

  return (
    <div className="detail-image-section">
      <div className="detail-image">
        <img src={galleryImages[activeIndex]} alt={`${alt} - view ${currentPage}`} />
      </div>

      {totalPages > 1 && (
        <nav className="image-pagination" aria-label="Product image navigation">
          <button
            type="button"
            className="image-pagination-nav"
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex((i) => i - 1)}
          >
            ← Previous
          </button>

          <div className="image-pagination-pages">
            {visiblePages.map((page) => (
              <button
                key={page}
                type="button"
                className={`image-pagination-page ${page === currentPage ? 'active' : ''}`}
                onClick={() => setActiveIndex(page - 1)}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="image-pagination-nav"
            disabled={activeIndex === totalPages - 1}
            onClick={() => setActiveIndex((i) => i + 1)}
          >
            Next →
          </button>
        </nav>
      )}
    </div>
  );
}
