import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedCategories: [],
  minPrice: '',
  maxPrice: '',
  selectedBrands: [],
  searchQuery: '',
  page: 1,
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    toggleCategory: (state, action) => {
      const category = action.payload;
      const index = state.selectedCategories.indexOf(category);
      if (index === -1) {
        state.selectedCategories.push(category);
      } else {
        state.selectedCategories.splice(index, 1);
      }
      state.page = 1;
    },
    setMinPrice: (state, action) => {
      state.minPrice = action.payload;
    },
    setMaxPrice: (state, action) => {
      state.maxPrice = action.payload;
    },
    applyPriceRange: (state, action) => {
      state.minPrice = action.payload.minPrice;
      state.maxPrice = action.payload.maxPrice;
      state.page = 1;
    },
    clearPriceRange: (state) => {
      state.minPrice = '';
      state.maxPrice = '';
      state.page = 1;
    },
    toggleBrand: (state, action) => {
      const brand = action.payload;
      const index = state.selectedBrands.indexOf(brand);
      if (index === -1) {
        state.selectedBrands.push(brand);
      } else {
        state.selectedBrands.splice(index, 1);
      }
      state.page = 1;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
    resetFilters: () => initialState,
    restoreFilters: (state, action) => {
      return { ...state, ...action.payload };
    },
  },
});

export const {
  toggleCategory,
  setMinPrice,
  setMaxPrice,
  applyPriceRange,
  clearPriceRange,
  toggleBrand,
  setSearchQuery,
  setPage,
  resetFilters,
  restoreFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
