// API utility for fetching products
export const fetchProducts = async () => {
  try {
    const response = await fetch('https://dummyjson.com/products');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    // Ensure products have stock field (dummyjson uses 'stock' field)
    const products = (data.products || []).map(product => ({
      ...product,
      stock: product.stock ?? 0, // Default to 0 if stock is missing
    }));
    return products;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

