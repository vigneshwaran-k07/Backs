import React, { useState, useMemo } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBadges } from './components/TrustBadges';
import { CategoryFilter } from './components/CategoryFilter';
import { ProductCard } from './components/ProductCard';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CheckoutPage } from './components/CheckoutPage';
import { OrderSuccessPage } from './components/OrderSuccessPage';
import { CartDrawer } from './components/CartDrawer';
import { ChaiPairingSection } from './components/ChaiPairingSection';
import { HeritageStory } from './components/HeritageStory';
import { ReviewsSection } from './components/ReviewsSection';
import { Footer } from './components/Footer';
import { CustomDropdown, DropdownOption } from './components/CustomDropdown';
import { PRODUCTS } from './data/products';
import { ProductCategory } from './types';
import { AdminProvider } from './admin/context/AdminContext';
import { AdminLayout } from './admin/components/AdminLayout';
import { DashboardPage } from './admin/pages/DashboardPage';
import { ProductsPage } from './admin/pages/ProductsPage';
import { ProductFormPage } from './admin/pages/ProductFormPage';
import { OrdersPage } from './admin/pages/OrdersPage';

const SORT_OPTIONS: DropdownOption[] = [
  { value: 'featured', label: 'Featured', badge: 'Popular' },
  { value: 'rating', label: 'Top Rated', badge: '★ 4.8+' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
];

// Main Storefront Home Page Component
const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [sortBy, setSortBy] = useState<string>('featured');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      return selectedCategory === 'all' || product.category === selectedCategory;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [selectedCategory, sortBy]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Hero Banner */}
      <Hero
        onExploreClick={() => scrollToSection('products')}
        onStoryClick={() => scrollToSection('story')}
      />

      {/* 4 Trust Features */}
      <TrustBadges />

      {/* Product Catalog Section */}
      <section id="products" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#C69A55] bg-[#3B241C] px-3.5 py-1 rounded-full border border-[#C69A55]/40 shadow-xs">
            Artisan Oven Showcase
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3B241C] mt-3">
            Fresh from the Nilgiri Hearth
          </h2>
          <p className="text-xs sm:text-sm text-[#70452F] mt-2">
            Baked daily in our Doddabetta wood ovens using pure hill-dairy butter and ancient family recipes.
          </p>
        </div>

        {/* Category Filter Pills (Straight X-Axis Row with Luxury Slim Golden Scrollbar) */}
        <div className="mb-8">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {/* Filter & Sort Controls bar with Custom Dropdown */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-[#A87952]/20 mb-8 text-xs font-semibold text-[#70452F]">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-[#3B241C]">
              Showing {filteredProducts.length} Specialties
            </span>
          </div>

          <div className="flex items-center gap-3">
            <CustomDropdown
              options={SORT_OPTIONS}
              value={sortBy}
              onChange={(val) => setSortBy(val)}
              labelPrefix="Sort"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenDetail={(id) => {
                navigate(`/product/${id}`);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ))}
        </div>

      </section>

      {/* The 2-Second Chai Dip Interactive Section */}
      <ChaiPairingSection />

      {/* The 1928 Nilgiri Heritage Story */}
      <HeritageStory />

      {/* Customer Reviews Section */}
      <ReviewsSection />
    </>
  );
};

// Global App Shell (Navbar, Routes, Footer, CartDrawer)
const AppShell: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigateSection = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGoHome = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen flex flex-col bg-[#F7EBD7] text-[#3B241C]">
      {/* Top Announcement Banner */}
      <AnnouncementBar />

      {/* Main Navigation (Search Bar Removed as requested) */}
      <Navbar
        onNavigateSection={handleNavigateSection}
        onGoHome={handleGoHome}
      />

      {/* Page Content routed via React Router */}
      <main className="flex-1 w-full max-w-full overflow-x-clip">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:productId" element={<ProductDetailPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Luxury Brand Footer */}
      <Footer />

      {/* Slide-out Cart Drawer */}
      <CartDrawer onProceedToCheckout={() => navigate('/checkout')} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ToastProvider>
        <CartProvider>
          <AdminProvider>
            <Routes>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<DashboardPage />} />
                <Route path="products" element={<ProductsPage />} />
                <Route path="products/new" element={<ProductFormPage />} />
                <Route path="products/:productId/edit" element={<ProductFormPage />} />
                <Route path="orders" element={<OrdersPage />} />
              </Route>
              <Route path="*" element={<AppShell />} />
            </Routes>
          </AdminProvider>
        </CartProvider>
      </ToastProvider>
    </BrowserRouter>
  );
};

export default App;
