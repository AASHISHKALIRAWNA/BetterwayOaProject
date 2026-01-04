import ProductCard from './ProductCard';
import './ProductList.css';

const ProductList = ({ products, cart, onAddToCart, onProductClick }) => {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p>No products found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      <h2 className="product-list-header">
        Products ({products.length})
      </h2>
      <div className="product-grid">
        {products.map((product) => {
          const cartItem = cart.find((item) => item.id === product.id);
          return (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              inCart={cartItem}
              onProductClick={onProductClick}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ProductList;

