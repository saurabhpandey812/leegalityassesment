import { Link } from 'react-router-dom';
import { useFilterContext } from '../context/FilterContext';

export default function ProductCard({ product }) {
  const { saveFiltersSnapshot } = useFilterContext();

  const handleClick = () => {
    saveFiltersSnapshot();
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="product-card"
      onClick={handleClick}
    >
      <div className="product-card-image">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </div>
      <div className="product-card-body">
        <h3 className="product-card-title">{product.title}</h3>
        <div className="product-card-meta">
          <span className="product-price">${product.price}</span>
          <span className="product-rating">★ {product.rating}</span>
        </div>
      </div>
    </Link>
  );
}
