import { useState, useEffect, useMemo, useCallback } from "react";
import { fetchProducts } from "./utils/api";
import { useCart } from "./hooks/useCart";
import Filters from "./components/Filters";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import ProductModal from "./components/ProductModal";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    searchTerm: "",
    category: "",
    sortOrder: "",
  });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleFilterChange = useCallback((newFilters) => {
    setFilters(newFilters);
  }, []);

  const {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    getTotalItems,
    getTotalPrice,
  } = useCart();

  // Fetch products on mount
  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const data = await fetchProducts();
      setProducts(data);
      setLoading(false);
    };
    loadProducts();
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Apply search filter
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      result = result.filter((product) =>
        product.title.toLowerCase().includes(searchLower)
      );
    }

    // Apply category filter
    if (filters.category) {
      result = result.filter(
        (product) => product.category === filters.category
      );
    }

    // Apply sorting
    if (filters.sortOrder === "low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.sortOrder === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, filters]);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const handleToggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const handleCloseCart = () => {
    setIsCartOpen(false);
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Mini E-Commerce Store</h1>
        <button className="cart-badge" onClick={handleToggleCart}>
          <span className="cart-icon">🛒</span>
          <span className="cart-count">{getTotalItems()}</span>
        </button>
      </header>

      <main className="app-main">
        <div className="products-section">
          <Filters products={products} onFilterChange={handleFilterChange} />
          <ProductList
            products={filteredProducts}
            cart={cart}
            onAddToCart={handleAddToCart}
            onProductClick={handleProductClick}
          />
        </div>
      </main>

      {isCartOpen && (
        <div className="cart-overlay" onClick={handleCloseCart}>
          <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
            <Cart
              cart={cart}
              onRemoveItem={removeFromCart}
              onUpdateQuantity={updateQuantity}
              totalItems={getTotalItems()}
              totalPrice={getTotalPrice()}
              onClose={handleCloseCart}
            />
          </div>
        </div>
      )}

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onAddToCart={handleAddToCart}
          inCart={cart.find((item) => item.id === selectedProduct.id)}
        />
      )}
    </div>
  );
}

export default App;
