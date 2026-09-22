import { Outlet, Navigate } from 'react-router-dom';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Box, Image, Settings, LogOut, Building } from 'lucide-react';

export default function AdminLayout() {
  const token = localStorage.getItem('adminToken');
  const location = useLocation();

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    window.location.href = '/admin/login';
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col hidden md:flex fixed h-full z-20">
        <div className="p-6 border-b border-gray-100">
          <img src="/brand/logivaultai-logo.png" alt="LogivaultAI" className="h-6 object-contain" />
          <div className="text-xs font-semibold text-company-purple mt-2 tracking-wider">ADMIN CONSOLE</div>
        </div>
        
        <nav className="flex-1 py-6 px-4 flex flex-col gap-2">
          <Link to="/admin/dashboard" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${location.pathname === '/admin/dashboard' ? 'bg-company-purple text-white' : 'text-gray-500 hover:bg-gray-50 hover:text-company-dark'}`}>
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
          <Link to="/admin/company" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${location.pathname.startsWith('/admin/company') ? 'bg-company-purple text-white' : 'text-gray-500 hover:bg-gray-50 hover:text-company-dark'}`}>
            <Building size={20} />
            Company
          </Link>
          <Link to="/admin/products" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${location.pathname.startsWith('/admin/products') ? 'bg-company-purple text-white' : 'text-gray-500 hover:bg-gray-50 hover:text-company-dark'}`}>
            <Box size={20} />
            Products
          </Link>
          <Link to="/admin/media" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${location.pathname.startsWith('/admin/media') ? 'bg-company-purple text-white' : 'text-gray-500 hover:bg-gray-50 hover:text-company-dark'}`}>
            <Image size={20} />
            Media Library
          </Link>
          <Link to="/admin/settings" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${location.pathname.startsWith('/admin/settings') ? 'bg-company-purple text-white' : 'text-gray-500 hover:bg-gray-50 hover:text-company-dark'}`}>
            <Settings size={20} />
            Settings
          </Link>
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2.5 w-full rounded-lg text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all"
          >
            <LogOut size={18} className="text-gray-400" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 bg-white/50 bg-grid-animated min-h-screen">
        <div className="absolute inset-0 pointer-events-none z-0 opacity-40">
          <div className="absolute top-0 right-0 w-1/3 h-1/3 glow-purple mix-blend-multiply blur-[120px]" />
        </div>
        <div className="relative z-10 p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
