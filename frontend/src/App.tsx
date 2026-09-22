import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navigation/Navbar';
import Hero from './components/hero/Hero';
import ProductCatalogue from './components/products/ProductCatalogue';
import ProductDetail from './pages/ProductDetail';
import AdminLogin from './components/admin/AdminLogin';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './components/admin/AdminDashboard';
import ProductList from './components/admin/products/ProductList';
import ProductEditor from './components/admin/products/ProductEditor';
import MediaLibrary from './pages/admin/MediaLibrary';
import CompanyEditor from './pages/admin/CompanyEditor';
import About from './pages/company/About';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes with Navbar */}
        <Route path="/*" element={
          <div className="min-h-screen bg-grid-animated relative">
            <div className="fixed inset-0 pointer-events-none z-0">
              <div className="absolute top-0 left-1/4 w-1/2 h-1/2 glow-purple mix-blend-multiply opacity-50 blur-[100px]" />
              <div className="absolute bottom-0 right-1/4 w-1/2 h-1/2 glow-indigo mix-blend-multiply opacity-50 blur-[100px]" />
            </div>
            
            <Navbar />
            
            <main className="relative z-10 pt-32 pb-24 px-6 max-w-6xl mx-auto">
              <Routes>
                <Route path="/" element={<Hero />} />
                <Route path="/products" element={<ProductCatalogue />} />
                <Route path="/products/:slug" element={<ProductDetail />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<div className="h-screen flex items-center justify-center text-4xl font-display text-company-dark">Contact Page Coming Soon</div>} />
              </Routes>
            </main>
          </div>
        } />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="products" element={<ProductList />} />
          <Route path="products/:id/edit" element={<ProductEditor />} />
          <Route path="products/new" element={<ProductEditor />} />
          <Route path="media" element={<MediaLibrary />} />
          <Route path="company" element={<CompanyEditor />} />
          <Route path="categories" element={<div className="p-8">Categories</div>} />
          <Route path="settings" element={<div className="p-8">Settings</div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
