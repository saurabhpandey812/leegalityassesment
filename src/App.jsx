import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import { FilterProvider } from './context/FilterContext';
import { SidebarProvider } from './context/SidebarContext';
import Navbar from './components/Navbar';
import ProductListingPage from './pages/ProductListingPage';
import ProductDetailPage from './pages/ProductDetailPage';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <FilterProvider>
        <SidebarProvider>
          <BrowserRouter>
            <div className="app">
              <Navbar />
              <Routes>
                <Route path="/" element={<ProductListingPage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
              </Routes>
            </div>
          </BrowserRouter>
        </SidebarProvider>
      </FilterProvider>
    </Provider>
  );
}

export default App;
