function ProductCard({ product, onAddToCart, onBuyNow, onViewDetails }) {
  const { title, price, rating, reviews, image, description } = product;

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={image} alt={title} />
      </div>
      <div className="product-title">{title}</div>
      <div className="product-description">{description}</div>
      <div className="product-rating">
        {"★".repeat(Math.round(rating))}{" "}
        <span className="rating-text">
          {rating.toFixed(1)} ({reviews})
        </span>
      </div>
      <div className="product-price">₹{price.toFixed(2)}</div>

      <div className="card-actions">
        <button
          className="btn-details"
          onClick={() => onViewDetails(product)}
        >
          View Details
        </button>
        <button
          className="btn-cart"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
        <button
          className="btn-buy"
          onClick={() => onBuyNow(product)}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
