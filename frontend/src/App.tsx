import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/navigation/Navbar';
import Footer from './components/navigation/Footer';
import Hero from './components/hero/Hero';
import ProductCatalogue from './components/products/ProductCatalogue';
import ProductDetail from './pages/ProductDetail';
import About from './pages/company/About';
import Contact from './pages/Contact';
import { PrivacyPolicy, TermsOfService, CookiePolicy } from './pages/legal/LegalPages';
import AdminLogin from './components/admin/AdminLogin';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './components/admin/AdminDashboard';
import ProductList from './components/admin/products/ProductList';
import ProductEditor from './components/admin/products/ProductEditor';
import MediaLibrary from './pages/admin/MediaLibrary';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Public Routes with Navbar & Footer */}
        <Route
          path="/*"
          element={
            <div className="min-h-screen bg-grid-animated relative flex flex-col justify-between">
              <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-0 left-1/4 w-1/2 h-1/2 glow-purple mix-blend-multiply opacity-40 blur-[100px]" />
                <div className="absolute bottom-0 right-1/4 w-1/2 h-1/2 glow-indigo mix-blend-multiply opacity-40 blur-[100px]" />
              </div>

              <Navbar />

              <main className="relative z-10 pt-28 pb-16 px-6 max-w-6xl mx-auto w-full flex-grow">
                <Routes>
                  <Route path="/" element={<Hero />} />
                  <Route path="/products" element={<ProductCatalogue />} />
                  <Route path="/products/:slug" element={<ProductDetail />} />
                  <Route path="/industries" element={<ProductCatalogue />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/privacy" element={<PrivacyPolicy />} />
                  <Route path="/legal/privacy" element={<PrivacyPolicy />} />
                  <Route path="/terms" element={<TermsOfService />} />
                  <Route path="/legal/terms" element={<TermsOfService />} />
                  <Route path="/cookies" element={<CookiePolicy />} />
                  <Route path="/legal/cookies" element={<CookiePolicy />} />
                </Routes>
              </main>

              <Footer />
            </div>
          }
        />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="products" element={<ProductList />} />
          <Route path="products/:id/edit" element={<ProductEditor />} />
          <Route path="products/new" element={<ProductEditor />} />
          <Route path="media" element={<MediaLibrary />} />
          <Route path="categories" element={<div className="p-8">Categories</div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
