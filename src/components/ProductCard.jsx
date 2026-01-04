import './ProductCard.css';

const ProductCard = ({ product, onAddToCart, inCart, onProductClick }) => {
  const isOutOfStock = product.stock === 0;
  const cartQuantity = inCart?.quantity || 0;

  return (
    <div className={`product-card ${isOutOfStock ? 'out-of-stock' : ''}`}>
      <div 
        className="product-image" 
        onClick={() => onProductClick && onProductClick(product)}
        style={{ cursor: onProductClick ? 'pointer' : 'default' }}
      >
        <img src={product.thumbnail} alt={product.title} />
      </div>
      <div className="product-info">
        <h3 
          className="product-name"
          onClick={() => onProductClick && onProductClick(product)}
          style={{ cursor: onProductClick ? 'pointer' : 'default' }}
        >
          {product.title}
        </h3>
        <p className="product-category">{product.category}</p>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <div className="product-stock">
          <span className={`stock-status ${isOutOfStock ? 'out' : 'in'}`}>
            {isOutOfStock ? 'Out of Stock' : 'In Stock'}
          </span>
          {!isOutOfStock && (
            <span className="stock-count">({product.stock} available)</span>
          )}
        </div>
        {cartQuantity > 0 && (
          <p className="cart-indicator">In cart: {cartQuantity}</p>
        )}
        <button
          className="add-to-cart-btn"
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          disabled={isOutOfStock}
        >
          {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

