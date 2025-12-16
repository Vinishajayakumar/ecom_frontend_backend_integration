import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get('http://localhost:5000/api/getproduct');
      
      if (response.data && Array.isArray(response.data)) {
        const mapped = response.data.map(product => ({
          id: product._id,
          title: product.name,
          price: product.price,
          rating: 4.5,
          reviews: Math.floor(Math.random() * 100) + 10,
          image: product.image,
          category: product.category,
          description: product.description,
          stock: product.stock
        }));
        setProducts(mapped);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to load products. Please check if the backend server is running on port 5000.');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const getProductById = (id) => {
    return products.find(product => product.id === id);
  };

  const getProductsByCategory = (category) => {
    if (!category) return products;
    return products.filter(product => 
      product.category.toLowerCase().includes(category.toLowerCase())
    );
  };

  return (
    <ProductContext.Provider value={{
      products,
      loading,
      error,
      fetchProducts,
      getProductById,
      getProductsByCategory
    }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within ProductProvider');
  }
  return context;
};