import './Cart.css';

const Cart = ({ cart, onRemoveItem, onUpdateQuantity, totalItems, totalPrice, onClose }) => {
  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <div className="cart-header-wrapper">
          <h2 className="cart-header">Shopping Cart</h2>
          {onClose && (
            <button className="cart-close-btn" onClick={onClose} aria-label="Close cart">
              ×
            </button>
          )}
        </div>
        <div className="cart-empty">
          <p>Your cart is empty</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header-wrapper">
        <h2 className="cart-header">Shopping Cart</h2>
        {onClose && (
          <button className="cart-close-btn" onClick={onClose} aria-label="Close cart">
            ×
          </button>
        )}
      </div>
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-image">
              <img src={item.thumbnail} alt={item.title} />
            </div>
            <div className="cart-item-details">
              <h3 className="cart-item-name">{item.title}</h3>
              <p className="cart-item-category">{item.category}</p>
              <p className="cart-item-price">${item.price.toFixed(2)}</p>
            </div>
            <div className="cart-item-controls">
              <div className="quantity-controls">
                <button
                  className="quantity-btn"
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1, item.stock)}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="quantity-value">{item.quantity}</span>
                <button
                  className="quantity-btn"
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1, item.stock)}
                  disabled={item.quantity >= item.stock}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <p className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button
                className="remove-btn"
                onClick={() => onRemoveItem(item.id)}
                aria-label="Remove item"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <div className="summary-row">
          <span>Total Items:</span>
          <span className="summary-value">{totalItems}</span>
        </div>
        <div className="summary-row total">
          <span>Total Price:</span>
          <span className="summary-value">${totalPrice.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default Cart;

