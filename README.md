# 🛒 Leegality - Frontend Engineering Assessment

Amazon-style Product Listing & Detail Application built with React, Redux, and Context API.

## Demo

Run locally: `npm run dev` → http://localhost:5173

## Setup Instructions

```bash
# Clone the repository
git clone <your-repo-url>
cd logalityassesment

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Features

- **Product Listing Page** — Filter sidebar (Category, Price Range, Brand) + Product grid with pagination
- **Product Detail Page** — Full product info with back navigation
- **Debounced Search** — 500ms debounce on search input to reduce API calls
- **Combined Filtering** — All filters work together; pagination resets on filter change
- **Loading & Error States** — Proper UX for async operations
- **Filter Persistence** — Filters remain applied when navigating back from detail page

## Tech Stack

- React 19 (Functional Components + Hooks)
- React Router v7
- Redux Toolkit (global state: products, filters)
- React Context (filter persistence via sessionStorage)
- CSS (Amazon-inspired styling)
- [DummyJSON Products API](https://dummyjson.com/docs/products)

## Architectural Decisions

### State Management

| Layer | Responsibility |
|-------|---------------|
| **Redux** | Products data, categories, brands, loading/error states, all filter values, pagination |
| **Context** | Filter snapshot save/restore across navigation using sessionStorage |

### API Strategy

- **Category filter** → `GET /products/category/{category}`
- **Search (debounced)** → `GET /products/search?q={query}`
- **Default listing** → Fetches all products (paginated API calls)
- **Brand & Price filters** → Applied client-side on fetched results (as permitted by assessment)
- **Pagination** → Client-side on filtered results (12 items per page)

### Component Structure

```
src/
├── api/           # API service layer
├── components/    # Reusable UI components
├── context/       # Filter persistence context
├── hooks/         # useDebounce custom hook
├── pages/         # Route-level pages
├── store/         # Redux slices & store
└── utils/         # Pure filter/pagination helpers
```

## Assumptions Made

1. Brand list is derived from currently loaded products (category/search scoped)
2. Price range filtering is client-side since DummyJSON doesn't support price query params
3. Search and category are mutually exclusive at API level — search takes priority when query is present
4. Pagination is client-side after filtering for accurate combined filter results
5. 12 products per page for grid layout

## Improvements (Given More Time)

- [ ] Server-side pagination with filter query params
- [ ] Unit & integration tests (Vitest + React Testing Library)
- [ ] Skeleton loading placeholders instead of spinner
- [ ] URL query params sync for shareable filtered views
- [ ] Virtualized list for large product catalogs
- [ ] TypeScript migration for type safety
- [ ] Deploy to Vercel/Netlify with CI/CD

## API Endpoints Used

- `GET https://dummyjson.com/products`
- `GET https://dummyjson.com/products/categories`
- `GET https://dummyjson.com/products/category/{category}`
- `GET https://dummyjson.com/products/search?q={query}`
- `GET https://dummyjson.com/products/{id}`
