function ProductDetailsPage({ product, onAddToCart, onBack }) {
  if (!product) return <div>Loading...</div>;

  return (
    <div className="product-details-page">
      <button onClick={onBack} className="back-btn">Back</button>
      <div className="product-details">
        <img src={product.image} alt={product.title} className="product-details-image" />
        <div className="product-details-info">
          <h2>{product.title}</h2>
          <p className="product-description">{product.description}</p>
          <p className="product-price">₹{product.price.toFixed(2)}</p>
          <p>Rating: {product.rating} ({product.reviews} reviews)</p>
          <button onClick={() => onAddToCart(product)} className="btn-cart">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsPage;