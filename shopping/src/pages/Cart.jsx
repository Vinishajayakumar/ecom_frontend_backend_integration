import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h2>Your Cart</h2>
        <p>Your cart is empty.</p>
        <button 
          className="btn-primary" 
          onClick={() => navigate('/products')}
          style={{ marginTop: '20px' }}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.title} className="cart-item-image" />
          <div className="cart-item-details">
            <div className="cart-item-title">{item.title}</div>
            <div className="cart-item-price">₹{item.price.toFixed(2)}</div>
          </div>
          <div className="cart-item-qty">
            <button onClick={() => updateQuantity(item.id, item.qty - 1)}>-</button>
            <span>{item.qty}</span>
            <button onClick={() => updateQuantity(item.id, item.qty + 1)}>+</button>
          </div>
          <div className="cart-item-total">₹{(item.price * item.qty).toFixed(2)}</div>
          <button 
            className="cart-item-remove"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      ))}

      <div className="cart-summary">
        <div className="cart-total">Total: ₹{totalPrice.toFixed(2)}</div>
        <button 
          className="btn-primary" 
          onClick={() => navigate('/checkout')}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;