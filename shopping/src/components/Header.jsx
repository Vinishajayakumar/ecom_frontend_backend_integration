import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { totalItems } = useCart();

  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <span>Free shipping on orders over ₹500!</span>
          <div className="header-contact">
            <span>📞 +1-555-123-4567</span>
            <span>📧 support@shopping.com</span>
          </div>
        </div>
      </div>
      
      <nav className="navbar">
        <div className="container">
          <Link to="/" className="logo">
            <h1>MINISO</h1>
          </Link>
          
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/contact">Contact</Link>
          </div>
          
          <div className="nav-actions">
            <div className="search-box">
              <input type="text" placeholder="Search products..." />
              <button>🔍</button>
            </div>
            <Link to="/cart" className="cart-btn">
              🛒 Cart ({totalItems})
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;