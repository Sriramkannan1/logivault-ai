import { useState, useEffect } from 'react';
import { Package, Globe, EyeOff, Star } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const url = import.meta.env.VITE_LOGIVAULT_API_URL;
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`${url}?action=adminDashboard&token=${token}`);
        const result = await response.json();
        
        if (result.status === 'success') {
          setStats(result.data);
        }
      } catch (e) {
        console.error("Failed to load dashboard stats", e);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-company-dark mb-8">Dashboard</h1>
      
      {loading ? (
        <div className="flex justify-center p-12"><div className="w-8 h-8 border-2 border-company-purple/20 border-t-company-purple rounded-full animate-spin" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Products" value={stats?.totalProducts || 0} icon={Package} color="text-company-purple" bg="bg-company-purple/10" />
          <StatCard title="Published" value={stats?.published || 0} icon={Globe} color="text-green-600" bg="bg-green-100" />
          <StatCard title="Coming Soon" value={stats?.comingSoon || 0} icon={EyeOff} color="text-orange-500" bg="bg-orange-100" />
          <StatCard title="Featured" value={stats?.featured || 0} icon={Star} color="text-blue-500" bg="bg-blue-100" />
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color, bg }: any) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${bg} ${color}`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-company-dark">{value}</p>
      </div>
    </div>
  );
}
