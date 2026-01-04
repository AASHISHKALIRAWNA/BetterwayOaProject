import { useState, useEffect } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import './Filters.css';

const Filters = ({ products, onFilterChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortOrder, setSortOrder] = useState('');

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Get unique categories from products
  const categories = [...new Set(products.map((p) => p.category))].sort();

  // Notify parent of filter changes
  useEffect(() => {
    onFilterChange({
      searchTerm: debouncedSearchTerm,
      category: selectedCategory,
      sortOrder,
    });
  }, [debouncedSearchTerm, selectedCategory, sortOrder, onFilterChange]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSortOrder('');
    onFilterChange({
      searchTerm: '',
      category: '',
      sortOrder: '',
    });
  };

  const hasActiveFilters = searchTerm || selectedCategory || sortOrder;

  return (
    <div className="filters-container">
      <div className="filters-header">
        <h2>Filters & Search</h2>
        {hasActiveFilters && (
          <button className="clear-filters-btn" onClick={handleClearFilters}>
            Clear All Filters
          </button>
        )}
      </div>

      <div className="filters-grid">
        <div className="filter-group">
          <label htmlFor="search">Search Products</label>
          <input
            id="search"
            type="text"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="category">Filter by Category</label>
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort">Sort by Price</label>
          <select
            id="sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="filter-select"
          >
            <option value="">Default</option>
            <option value="low-high">Low to High</option>
            <option value="high-low">High to Low</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Filters;

