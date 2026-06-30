export default function StarRating({ rating, showValue = true }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <span className="star-rating" aria-label={`Rating ${rating} out of 5`}>
      {Array.from({ length: fullStars }, (_, i) => (
        <span key={`full-${i}`} className="star star-full">
          ★
        </span>
      ))}
      {hasHalf && <span className="star star-half">★</span>}
      {Array.from({ length: emptyStars }, (_, i) => (
        <span key={`empty-${i}`} className="star star-empty">
          ★
        </span>
      ))}
      {showValue && <span className="star-rating-value">({rating})</span>}
    </span>
  );
}
