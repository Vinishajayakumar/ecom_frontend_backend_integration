import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="navbar">
      <Link to="/" className="nav-logo">Shopping</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <div className="nav-search">
        <input placeholder="Search products" />
        <button>Search</button>
      </div>
      <Link to="/cart" className="nav-cart">Cart ({totalItems})</Link>
    </header>
  );
}

export default Navbar;
