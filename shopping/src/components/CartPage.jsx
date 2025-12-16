function CartPage({ cart, onAdd, onRemove, onCheckout }) {
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h2>Your Cart</h2>
        <p>Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.title} className="cart-item-image" />
          <div className="cart-item-title">{item.title}</div>
          <div className="cart-item-qty">
            <button onClick={() => onRemove(item.id)}>-</button>
            <span>{item.qty}</span>
            <button onClick={() => onAdd(item)}>+</button>
          </div>
          <div>₹{(item.price * item.qty).toFixed(2)}</div>
        </div>
      ))}

      <div className="cart-summary">
        Total: ₹{totalPrice.toFixed(2)}
      </div>

      <button className="btn-primary" onClick={onCheckout}>
        Proceed to Buy
      </button>
    </div>
  );
}

export default CartPage;
