import StarRating from './StarRating';

export default function ProductReviews({ reviews = [] }) {
  if (!reviews.length) {
    return (
      <section className="detail-reviews-section">
        <h2 className="detail-section-title">Reviews</h2>
        <p className="detail-no-reviews">No reviews yet for this product.</p>
      </section>
    );
  }

  return (
    <section className="detail-reviews-section">
      <h2 className="detail-section-title">Reviews</h2>
      <ul className="detail-reviews-list">
        {reviews.map((review, index) => (
          <li key={`${review.reviewerEmail}-${index}`} className="detail-review-item">
            <div className="detail-review-header">
              <p className="detail-reviewer-name">{review.reviewerName}</p>
              <StarRating rating={review.rating} />
            </div>
            <p className="detail-review-comment">{review.comment}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
