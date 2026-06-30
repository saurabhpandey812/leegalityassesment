import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  fetchCategories,
  fetchAllProducts,
  fetchProductsByCategories,
  searchProducts,
  fetchProductById,
} from '../api/productsApi';

export const loadCategories = createAsyncThunk('products/loadCategories', async () => {
  return fetchCategories();
});

export const loadProductsForListing = createAsyncThunk(
  'products/loadProductsForListing',
  async ({ selectedCategories, searchQuery }, { rejectWithValue }) => {
    try {
      if (searchQuery.trim()) {
        return await searchProducts(searchQuery.trim());
      }
      if (selectedCategories.length > 0) {
        return await fetchProductsByCategories(selectedCategories);
      }
      return await fetchAllProducts();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const loadProductDetail = createAsyncThunk(
  'products/loadProductDetail',
  async (id, { rejectWithValue }) => {
    try {
      return await fetchProductById(id);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    categories: [],
    products: [],
    brands: [],
    productDetail: null,
    loading: false,
    detailLoading: false,
    error: null,
    detailError: null,
  },
  reducers: {
    clearProductDetail: (state) => {
      state.productDetail = null;
      state.detailError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCategories.pending, (state) => {
        state.error = null;
      })
      .addCase(loadCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      .addCase(loadCategories.rejected, (state, action) => {
        state.error = action.error.message;
      })
      .addCase(loadProductsForListing.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadProductsForListing.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
        const uniqueBrands = [...new Set(action.payload.map((p) => p.brand).filter(Boolean))].sort();
        state.brands = uniqueBrands;
      })
      .addCase(loadProductsForListing.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
        state.products = [];
      })
      .addCase(loadProductDetail.pending, (state) => {
        state.detailLoading = true;
        state.detailError = null;
      })
      .addCase(loadProductDetail.fulfilled, (state, action) => {
        state.detailLoading = false;
        state.productDetail = action.payload;
      })
      .addCase(loadProductDetail.rejected, (state, action) => {
        state.detailLoading = false;
        state.detailError = action.payload || action.error.message;
      });
  },
});

export const { clearProductDetail } = productsSlice.actions;
export default productsSlice.reducer;
