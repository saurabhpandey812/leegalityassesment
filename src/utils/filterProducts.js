export function applyClientFilters(products, { minPrice, maxPrice, selectedBrands, selectedCategories }) {
  return products.filter((product) => {
    if (selectedCategories?.length > 0 && !selectedCategories.includes(product.category)) {
      return false;
    }

    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
      return false;
    }

    const price = product.price;
    const min = minPrice !== '' ? Number(minPrice) : null;
    const max = maxPrice !== '' ? Number(maxPrice) : null;

    if (min !== null && !Number.isNaN(min) && price < min) return false;
    if (max !== null && !Number.isNaN(max) && price > max) return false;

    return true;
  });
}

export function paginateItems(items, page, itemsPerPage = 12) {
  const start = (page - 1) * itemsPerPage;
  return items.slice(start, start + itemsPerPage);
}
