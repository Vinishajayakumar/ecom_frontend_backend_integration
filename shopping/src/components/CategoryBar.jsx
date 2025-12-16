import { Link, useLocation } from 'react-router-dom';

function CategoryBar() {
  const location = useLocation();

  return (
    <nav className="category-bar">
      <Link 
        to="/products" 
        className={`category-chip ${location.pathname === '/products' ? 'active' : ''}`}
      >
        All Products
      </Link>
      <Link 
        to="/products/womens" 
        className={`category-chip ${location.pathname.includes('womens') ? 'active' : ''}`}
      >
        Womens Dress
      </Link>
      <Link 
        to="/products/mens" 
        className={`category-chip ${location.pathname.includes('mens') ? 'active' : ''}`}
      >
        Mens Dress
      </Link>
    </nav>
  );
}

export default CategoryBar;
