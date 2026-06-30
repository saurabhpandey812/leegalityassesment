import { useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loadProductDetail, clearProductDetail } from '../store/productsSlice';
import { useFilterContext } from '../context/FilterContext';
import ProductImageGallery from '../components/ProductImageGallery';
import ProductReviews from '../components/ProductReviews';
import StarRating from '../components/StarRating';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { restoreFiltersSnapshot } = useFilterContext();
  const { productDetail, detailLoading, detailError } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(loadProductDetail(id));
    return () => dispatch(clearProductDetail());
  }, [dispatch, id]);

  const productImages = useMemo(() => {
    if (!productDetail) return [];
    if (productDetail.images?.length > 0) return productDetail.images;
    return productDetail.thumbnail ? [productDetail.thumbnail] : [];
  }, [productDetail]);

  const handleBack = () => {
    restoreFiltersSnapshot();
    navigate('/');
  };

  if (detailLoading) {
    return <LoadingSpinner message="Loading product details..." />;
  }

  if (detailError) {
    return (
      <div className="detail-page">
        <ErrorMessage
          message={detailError}
          onRetry={() => dispatch(loadProductDetail(id))}
        />
        <button type="button" className="btn-back" onClick={handleBack}>
          ← Back
        </button>
      </div>
    );
  }

  if (!productDetail) return null;

  return (
    <div className="detail-page">
      <button type="button" className="btn-back" onClick={handleBack}>
        ← Back
      </button>

      <div className="detail-content">
        <ProductImageGallery images={productImages} alt={productDetail.title} />

        <div className="detail-info">
          <h1>{productDetail.title}</h1>

          <div className="detail-price-rating">
            <p className="detail-price">${productDetail.price}</p>
            <StarRating rating={productDetail.rating} />
          </div>

          <div className="detail-meta">
            <p><strong>Brand:</strong> {productDetail.brand}</p>
            <p><strong>Category:</strong> {productDetail.category}</p>
          </div>

          <section className="detail-description-section">
            <h2 className="detail-section-title">Description</h2>
            <p className="detail-description">{productDetail.description}</p>
          </section>

          <ProductReviews reviews={productDetail.reviews} />
        </div>
      </div>
    </div>
  );
}
