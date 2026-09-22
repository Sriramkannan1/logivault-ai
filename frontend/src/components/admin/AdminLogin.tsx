import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const url = import.meta.env.VITE_LOGIVAULT_API_URL;
      const response = await fetch(`${url}?action=adminLogin`, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ email, password }),
      });
      
      const result = await response.json();
      
      if (result.status === 'success') {
        localStorage.setItem('adminToken', result.data.token);
        navigate('/admin/dashboard');
      } else {
        setError(result.message || 'Login failed');
      }
    } catch (err) {
      setError('Connection error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center bg-grid-animated">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-1/3 h-1/3 glow-purple mix-blend-multiply opacity-30 blur-[100px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-10 w-full max-w-md relative z-10"
      >
        <div className="flex justify-center mb-8">
          <img src="/brand/logivaultai-logo.png" alt="LogivaultAI" className="h-8 object-contain" />
        </div>
        
        <h2 className="text-2xl font-semibold text-company-dark text-center mb-2">Admin Portal</h2>
        <p className="text-company-muted text-center text-sm mb-8">Sign in to manage the LogivaultAI ecosystem</p>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium mb-6 border border-red-100 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-medium text-company-dark mb-1.5">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-company-purple/20 focus:border-company-purple focus:ring-1 focus:ring-company-purple outline-none transition-all bg-white/50"
              required 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-company-dark mb-1.5">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-company-purple/20 focus:border-company-purple focus:ring-1 focus:ring-company-purple outline-none transition-all bg-white/50"
              required 
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full mt-2 bg-company-purple hover:bg-company-indigo text-white font-medium py-3 rounded-lg transition-all shadow-[0_4px_14px_rgba(109,40,217,0.25)] disabled:opacity-70 flex justify-center"
          >
            {isLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Sign In'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
