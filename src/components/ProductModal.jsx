import './ProductModal.css';

const ProductModal = ({ product, isOpen, onClose, onAddToCart, inCart }) => {
  if (!isOpen || !product) return null;

  const isOutOfStock = product.stock === 0;
  const cartQuantity = inCart?.quantity || 0;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="modal-body">
          <div className="modal-image">
            <img src={product.images?.[0] || product.thumbnail} alt={product.title} />
          </div>
          <div className="modal-info">
            <h2 className="modal-title">{product.title}</h2>
            <p className="modal-category">{product.category}</p>
            <p className="modal-description">{product.description}</p>
            <div className="modal-details">
              <div className="detail-row">
                <span className="detail-label">Price:</span>
                <span className="detail-value">${product.price.toFixed(2)}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Stock:</span>
                <span className={`detail-value ${isOutOfStock ? 'out' : 'in'}`}>
                  {isOutOfStock ? 'Out of Stock' : `${product.stock} available`}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Brand:</span>
                <span className="detail-value">{product.brand || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Rating:</span>
                <span className="detail-value">
                  {product.rating ? `${product.rating} ⭐` : 'N/A'}
                </span>
              </div>
            </div>
            {cartQuantity > 0 && (
              <p className="modal-cart-indicator">In cart: {cartQuantity}</p>
            )}
            <button
              className="modal-add-btn"
              onClick={() => {
                onAddToCart(product);
              }}
              disabled={isOutOfStock}
            >
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;

