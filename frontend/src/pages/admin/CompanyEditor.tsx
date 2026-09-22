import { useState, useEffect } from 'react';
import { Save, AlertCircle, Building, Users, Target, Phone, Link as LinkIcon, Search } from 'lucide-react';
import { companyService } from '../../services/companyService';
import type { CompanyProfile } from '../../types/company';
import MediaSelector from '../../components/admin/media/MediaSelector';

export default function CompanyEditor() {
  const [company, setCompany] = useState<CompanyProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const token = localStorage.getItem('adminToken') || '';
        const data = await companyService.getCompany(token);
        setCompany(data);
      } catch (err: any) {
        setError(err.message || 'Failed to load company profile.');
      } finally {
        setLoading(false);
      }
    };
    fetchCompany();
  }, []);

  const handleChange = (field: keyof CompanyProfile, value: any) => {
    setCompany((prev: any) => prev ? { ...prev, [field]: value } : null);
    setSuccess(false);
  };

  const handleNestedChange = (parent: keyof CompanyProfile, field: string, value: any) => {
    setCompany((prev: any) => {
      if (!prev) return null;
      return {
        ...prev,
        [parent]: {
          ...(prev[parent] as any || {}),
          [field]: value
        }
      };
    });
    setSuccess(false);
  };

  const handleSave = async () => {
    if (!company) return;
    setSaving(true);
    setError('');
    setSuccess(false);
    
    try {
      const token = localStorage.getItem('adminToken') || '';
      const updated = await companyService.updateCompany(token, company);
      setCompany(updated);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.message || 'Failed to save company profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-gray-500">Loading company profile...</div>;
  }

  if (error && !company) {
    return <div className="p-8 text-red-600">Error: {error}</div>;
  }

  if (!company) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display text-company-dark tracking-tight">Company Profile</h1>
          <p className="text-gray-500 mt-1">Manage global corporate information and settings.</p>
        </div>
        <div className="flex items-center gap-4">
          {success && <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1.5 rounded-lg border border-green-100">Company information updated</span>}
          {error && <span className="text-sm font-medium text-red-600 bg-red-50 px-3 py-1.5 rounded-lg border border-red-100 flex items-center gap-1"><AlertCircle size={14} /> Failed to save</span>}
          <button 
            onClick={handleSave} 
            disabled={saving}
            className="flex items-center gap-2 bg-company-purple text-white px-6 py-2.5 rounded-xl font-medium hover:bg-company-indigo transition-colors shadow-sm disabled:opacity-70"
          >
            <Save size={18} /> {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="flex gap-8 items-start">
        <div className="w-64 shrink-0 flex flex-col gap-1 sticky top-24">
          <TabButton id="overview" label="Overview" icon={Building} active={activeTab} setActive={setActiveTab} />
          <TabButton id="vision" label="Vision & Mission" icon={Target} active={activeTab} setActive={setActiveTab} />
          <TabButton id="founder" label="Founder" icon={Users} active={activeTab} setActive={setActiveTab} />
          <TabButton id="contact" label="Contact" icon={Phone} active={activeTab} setActive={setActiveTab} />
          <TabButton id="social" label="Social Links" icon={LinkIcon} active={activeTab} setActive={setActiveTab} />
          <TabButton id="seo" label="SEO" icon={Search} active={activeTab} setActive={setActiveTab} />
        </div>

        <div className="flex-1 bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-company-dark mb-2">Company Name</label>
                <input 
                  type="text" 
                  value={company.name} 
                  onChange={e => handleChange('name', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-company-purple transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-company-dark mb-2">Short Description</label>
                <textarea 
                  value={company.shortDescription} 
                  onChange={e => handleChange('shortDescription', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-company-purple transition-colors h-24 resize-none"
                  placeholder="e.g. Building focused intelligent products for real-world problems."
                />
                <p className="text-xs text-gray-500 mt-2">Used in the hero section of the About page and meta tags.</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-company-dark mb-2">Full Description</label>
                <textarea 
                  value={company.description} 
                  onChange={e => handleChange('description', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-company-purple transition-colors h-48 resize-none"
                  placeholder="Detailed company background and story."
                />
              </div>
            </div>
          )}

          {activeTab === 'vision' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-company-dark mb-2">Vision</label>
                <textarea 
                  value={company.vision} 
                  onChange={e => handleChange('vision', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-company-purple transition-colors h-32 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-company-dark mb-2">Mission</label>
                <textarea 
                  value={company.mission || ''} 
                  onChange={e => handleChange('mission', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-company-purple transition-colors h-32 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-company-dark mb-2">Philosophy</label>
                <textarea 
                  value={company.philosophy || ''} 
                  onChange={e => handleChange('philosophy', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-company-purple transition-colors h-32 resize-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'founder' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-company-dark mb-2">Founder Name</label>
                  <input 
                    type="text" 
                    value={company.founder.name} 
                    onChange={e => handleNestedChange('founder', 'name', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-company-purple transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-company-dark mb-2">Role</label>
                  <input 
                    type="text" 
                    value={company.founder.role} 
                    onChange={e => handleNestedChange('founder', 'role', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-company-purple transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-company-dark mb-2">Bio</label>
                <textarea 
                  value={company.founder.bio || ''} 
                  onChange={e => handleNestedChange('founder', 'bio', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-company-purple transition-colors h-48 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-company-dark mb-2">Founder Photo</label>
                <div className="max-w-xs">
                  <MediaSelector 
                    value={company.founder.image} 
                    onChange={(val: any) => handleNestedChange('founder', 'image', val)} 
                    assetType="other" 
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-company-dark mb-2">Primary Email</label>
                <input 
                  type="email" 
                  value={company.email} 
                  onChange={e => handleChange('email', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-company-purple transition-colors"
                  placeholder="info.logivaultai@gmail.com"
                />
              </div>
            </div>
          )}

          {activeTab === 'social' && (
            <div className="space-y-4">
              <p className="text-sm text-gray-500 mb-6">Enter full URLs for your social profiles. Leave blank to hide.</p>
              {['linkedin', 'github', 'x', 'youtube', 'instagram'].map((platform) => (
                <div key={platform}>
                  <label className="block text-sm font-medium text-company-dark mb-2 capitalize">{platform}</label>
                  <input 
                    type="url" 
                    value={company.socialLinks[platform as keyof typeof company.socialLinks] || ''} 
                    onChange={e => handleNestedChange('socialLinks', platform, e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-company-purple transition-colors"
                    placeholder={`https://${platform}.com/...`}
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'seo' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-company-dark mb-2">SEO Title</label>
                <input 
                  type="text" 
                  value={company.seo?.title || ''} 
                  onChange={e => handleNestedChange('seo', 'title', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-company-purple transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-company-dark mb-2">SEO Description</label>
                <textarea 
                  value={company.seo?.description || ''} 
                  onChange={e => handleNestedChange('seo', 'description', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-company-purple transition-colors h-32 resize-none"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TabButton({ id, label, icon: Icon, active, setActive }: any) {
  const isActive = active === id;
  return (
    <button
      onClick={() => setActive(id)}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-left ${
        isActive 
          ? 'bg-company-purple/5 text-company-purple' 
          : 'text-gray-500 hover:bg-gray-50 hover:text-company-dark'
      }`}
    >
      <Icon size={18} className={isActive ? 'text-company-purple' : 'text-gray-400'} />
      {label}
    </button>
  );
}
