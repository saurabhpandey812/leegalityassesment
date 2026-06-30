const BASE_URL = 'https://dummyjson.com';

async function handleResponse(response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `Request failed with status ${response.status}`);
  }
  return response.json();
}

export async function fetchCategories() {
  const response = await fetch(`${BASE_URL}/products/categories`);
  return handleResponse(response);
}

export async function fetchProducts(limit = 100, skip = 0) {
  const response = await fetch(`${BASE_URL}/products?limit=${limit}&skip=${skip}`);
  return handleResponse(response);
}

export async function fetchAllProducts() {
  const first = await fetchProducts(100, 0);
  if (first.total <= 100) return first.products;

  const second = await fetchProducts(100, 100);
  return [...first.products, ...second.products];
}

export async function fetchProductsByCategory(category) {
  const response = await fetch(`${BASE_URL}/products/category/${encodeURIComponent(category)}`);
  const data = await handleResponse(response);
  return data.products;
}

export async function fetchProductsByCategories(categories) {
  const results = await Promise.all(categories.map((cat) => fetchProductsByCategory(cat)));
  const merged = new Map();
  results.flat().forEach((product) => merged.set(product.id, product));
  return Array.from(merged.values());
}

export async function searchProducts(query) {
  const response = await fetch(`${BASE_URL}/products/search?q=${encodeURIComponent(query)}`);
  const data = await handleResponse(response);
  return data.products;
}

export async function fetchProductById(id) {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  return handleResponse(response);
}
