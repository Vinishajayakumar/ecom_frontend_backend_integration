import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById } = useProducts();
  const { addToCart } = useCart();

  const product = getProductById(id);

  if (!product) {
    return (
      <div className="content">
        <div style={{ textAlign: 'center', padding: '50px' }}>
          Product not found
        </div>
      </div>
    );
  }

  const handleBuyNow = () => {
    addToCart(product);
    navigate('/checkout');
  };

  return (
    <div className="content">
      <button 
        onClick={() => navigate(-1)} 
        className="btn-outline"
        style={{ marginBottom: '20px' }}
      >
        ← Back
      </button>
      
      <div className="product-details">
        <div className="product-details-image">
          <img src={product.image} alt={product.title} />
        </div>
        
        <div className="product-details-info">
          <h1>{product.title}</h1>
          <div className="product-rating">
            {"★".repeat(Math.round(product.rating))}{" "}
            <span className="rating-text">
              {product.rating.toFixed(1)} ({product.reviews} reviews)
            </span>
          </div>
          <div className="product-price">₹{product.price.toFixed(2)}</div>
          <div className="product-description">
            <p>{product.description}</p>
          </div>
          <div className="product-stock">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </div>
          
          <div className="product-actions">
            <button 
              className="btn-cart" 
              onClick={() => addToCart(product)}
              disabled={product.stock === 0}
            >
              Add to Cart
            </button>
            <button 
              className="btn-primary" 
              onClick={handleBuyNow}
              disabled={product.stock === 0}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;