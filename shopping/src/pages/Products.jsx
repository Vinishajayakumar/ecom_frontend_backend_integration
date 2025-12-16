import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import CategoryBar from '../components/CategoryBar';
import ProductGrid from '../components/ProductGrid';

const Products = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const { products, loading, error } = useProducts();
  const { addToCart } = useCart();

  const filteredProducts = category 
    ? products.filter(p => {
        if (category === 'womens') return p.category.toLowerCase().includes('womens');
        if (category === 'mens') return p.category.toLowerCase().includes('mens');
        return p.category.toLowerCase().includes(category.toLowerCase());
      })
    : products;

  const handleViewDetails = (product) => {
    navigate(`/product/${product.id}`);
  };

  const handleBuyNow = (product) => {
    addToCart(product);
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="content">
        <div style={{ textAlign: 'center', padding: '50px' }}>
          Loading products...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="content">
        <div style={{ textAlign: 'center', padding: '50px', color: 'red' }}>
          {error}
        </div>
      </div>
    );
  }

  return (
    <div>
      <CategoryBar />
      <div className="content">
        <h2 className="section-title">
          {category ? `${category} Products` : 'All Products'}
        </h2>
        <ProductGrid
          products={filteredProducts}
          onAddToCart={addToCart}
          onBuyNow={handleBuyNow}
          onViewDetails={handleViewDetails}
        />
      </div>
    </div>
  );
};

export default Products;