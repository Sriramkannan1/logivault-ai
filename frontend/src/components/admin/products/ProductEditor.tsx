import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Eye, Layout, Type, List, Briefcase, Link as LinkIcon, Layers, Image as ImageIcon, FileJson } from 'lucide-react';
import FeatureEditor from './editors/FeatureEditor';
import CapabilityEditor from './editors/CapabilityEditor';
import UseCaseEditor from './editors/UseCaseEditor';
import IntegrationEditor from './editors/IntegrationEditor';
import JsonImportPanel from './editors/JsonImportPanel';
import MediaSelector from '../media/MediaSelector';
import { normalizeProduct } from '../../../lib/productData';

export default function ProductEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === 'new';
  const [savedId, setSavedId] = useState<string | null>(isNew ? null : id || null);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  
  const [formData, setFormData] = useState<any>({
    name: '', slug: '', tagline: '', shortDescription: '', longDescription: '',
    category: '', websiteUrl: '', documentationUrl: '',
    status: 'DRAFT', visibility: 'PRIVATE', featured: false,
    problemStatement: '', howItWorks: '',
    features: [], useCases: [], capabilities: [], integrations: []
  });

  useEffect(() => {
    if (!isNew) {
      // Fetch product data
      const fetchProduct = async () => {
        try {
          const url = import.meta.env.VITE_LOGIVAULT_API_URL;
          const token = localStorage.getItem('adminToken');
          const response = await fetch(`${url}?action=adminProducts&token=${token}`);
          const result = await response.json();
          if (result.status === 'success') {
            const product = result.data.find((p: any) => p.id === id);
            if (product) setFormData(normalizeProduct(product));
          }
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id, isNew]);

  const handleChange = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  const savePayload = async (payload: any, silent = false) => {
    setSaving(true);
    try {
      const url = import.meta.env.VITE_LOGIVAULT_API_URL;
      const token = localStorage.getItem('adminToken');
      const action = !savedId ? 'createProduct' : 'updateProduct';
      const bodyPayload = !savedId ? { ...payload, id: undefined } : { ...payload, id: savedId };

      const res = await fetch(`${url}?action=${action}&token=${token}`, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(bodyPayload),
      });
      const result = await res.json();
      if (result.status === 'success') {
        if (!savedId && result.data?.id) {
          setSavedId(result.data.id);
          setFormData((prev: any) => ({ ...prev, id: result.data.id }));
          navigate(`/admin/products/${result.data.id}/edit`, { replace: true });
        }
        if (!silent) alert('Saved successfully!');
      } else if (result.code === 401 || String(result.message).toLowerCase().includes('unauthorized')) {
        localStorage.removeItem('adminToken');
        navigate('/admin/login', { replace: true });
        throw new Error('Your admin session expired. Please sign in again.');
      } else {
        throw new Error(result.message || 'Save failed');
      }
    } catch (e: any) {
      if (!silent) alert('Error: ' + e.message);
      throw e;
    } finally {
      setSaving(false);
    }
  };

  const handleSave = async () => {
    if (!formData.name) return alert('Product Name is required.');

    const invalidFeature = (formData.features || []).find((f: any) => !f.title || !f.description);
    if (invalidFeature) return alert('All Features must have a title and description.');

    const invalidUseCase = (formData.useCases || []).find((u: any) => !u.title || !u.description);
    if (invalidUseCase) return alert('All Use Cases must have a title and description.');

    await savePayload(formData);
  };

  const handleApplyJson = async (parsed: any) => {
    setFormData(parsed);
    if (parsed.name) {
      await savePayload(parsed, true);
    }
  };

  const handleMediaLinked = (updates: Record<string, any>) => {
    setFormData((prev: any) => {
      const next = { ...prev, ...updates };
      if (next.id && next.name) {
        savePayload(next, true).catch(() => {});
      }
      return next;
    });
  };

  if (loading) return <div className="p-12 text-center">Loading...</div>;

  return (
    <div className="pb-24">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/admin/products')} className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-semibold text-company-dark">
            {isNew ? 'New Product' : formData.name}
          </h1>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-medium transition-all">
            <Eye size={16} /> Preview
          </button>
          <button 
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 bg-company-purple hover:bg-company-indigo text-white px-4 py-2 rounded-lg text-sm font-medium transition-all"
          >
            {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save size={16} />}
            {saving ? 'Saving...' : 'Save Product'}
          </button>
        </div>
      </div>

      <div className="flex gap-8">
        <div className="w-64 shrink-0 flex flex-col gap-1">
          <TabButton id="overview" label="Overview" icon={Layout} active={activeTab} setActive={setActiveTab} />
          <TabButton id="media" label="Media" icon={ImageIcon} active={activeTab} setActive={setActiveTab} />
          <TabButton id="story" label="Story" icon={Type} active={activeTab} setActive={setActiveTab} />
          <TabButton id="features" label="Features" icon={List} active={activeTab} setActive={setActiveTab} />
          <TabButton id="capabilities" label="Capabilities" icon={Layers} active={activeTab} setActive={setActiveTab} />
          <TabButton id="usecases" label="Use Cases" icon={Briefcase} active={activeTab} setActive={setActiveTab} />
          <TabButton id="integrations" label="Integrations" icon={LinkIcon} active={activeTab} setActive={setActiveTab} />
          <TabButton id="json-import" label="JSON Import" icon={FileJson} active={activeTab} setActive={setActiveTab} />
        </div>

        <div className="flex-1 bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-company-dark mb-1.5">Product Name</label>
                  <input type="text" value={formData.name} onChange={e => handleChange('name', e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-company-dark mb-1.5">Slug (URL)</label>
                  <input type="text" value={formData.slug} onChange={e => handleChange('slug', e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-company-dark mb-1.5">Tagline</label>
                <input type="text" value={formData.tagline || ''} onChange={e => handleChange('tagline', e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none" />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-company-dark mb-1.5">Category</label>
                  <input type="text" value={formData.category || ''} onChange={e => handleChange('category', e.target.value)} placeholder="e.g. Local AI & Fine-Tuning" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-company-dark mb-1.5">Project Website URL</label>
                  <input type="url" value={formData.websiteUrl || ''} onChange={e => handleChange('websiteUrl', e.target.value)} placeholder="https://..." className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-company-dark mb-1.5">Documentation URL</label>
                <input type="url" value={formData.documentationUrl || ''} onChange={e => handleChange('documentationUrl', e.target.value)} placeholder="https://..." className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium text-company-dark mb-1.5">Short Description</label>
                <textarea value={formData.shortDescription || ''} onChange={e => handleChange('shortDescription', e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none h-24 resize-none" />
              </div>

              <div>
                <label className="block text-sm font-medium text-company-dark mb-1.5">Overview (Long Description)</label>
                <textarea value={formData.longDescription || ''} onChange={e => handleChange('longDescription', e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none h-32 resize-y" />
              </div>

              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-gray-100">
                <div>
                  <label className="block text-sm font-medium text-company-dark mb-1.5">Status</label>
                  <select value={formData.status} onChange={e => handleChange('status', e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 bg-white focus:border-company-purple outline-none">
                    <option value="DRAFT">Draft</option>
                    <option value="PUBLISHED">Published</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-company-dark mb-1.5">Visibility</label>
                  <select value={formData.visibility} onChange={e => handleChange('visibility', e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 bg-white focus:border-company-purple outline-none">
                    <option value="PRIVATE">Private</option>
                    <option value="PUBLIC">Public</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-company-dark mb-1.5">Featured</label>
                  <select value={formData.featured ? "true" : "false"} onChange={e => handleChange('featured', e.target.value === "true")} className="w-full px-4 py-2 rounded-lg border border-gray-200 bg-white focus:border-company-purple outline-none">
                    <option value="false">No</option>
                    <option value="true">Yes</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'media' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-medium text-company-dark mb-4 border-b border-gray-100 pb-2">Primary Branding</h3>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-2">Product Logo</label>
                    <MediaSelector value={formData.logo} onChange={val => handleChange('logo', val)} assetType="logo" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-2">Thumbnail Image</label>
                    <MediaSelector value={formData.thumbnail} onChange={val => handleChange('thumbnail', val)} assetType="thumbnail" />
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-company-dark mb-4 border-b border-gray-100 pb-2">Hero Image</h3>
                <label className="block text-xs font-medium text-gray-500 mb-2">Main page hero artwork</label>
                <MediaSelector value={formData.hero} onChange={val => handleChange('hero', val)} assetType="hero" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-company-dark mb-4 border-b border-gray-100 pb-2">Screenshots</h3>
                <label className="block text-xs font-medium text-gray-500 mb-2">Product interface screenshots</label>
                <MediaSelector value={formData.screenshots || []} onChange={val => handleChange('screenshots', val)} multiple assetType="screenshot" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-company-dark mb-4 border-b border-gray-100 pb-2">Architecture Diagrams</h3>
                <label className="block text-xs font-medium text-gray-500 mb-2">Technical diagrams</label>
                <MediaSelector value={formData.diagrams || []} onChange={val => handleChange('diagrams', val)} multiple assetType="diagram" />
              </div>
            </div>
          )}

          {activeTab === 'story' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-company-dark mb-1.5">The Problem</label>
                <textarea value={formData.problemStatement} onChange={e => handleChange('problemStatement', e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none h-32" />
              </div>
              <div>
                <label className="block text-sm font-medium text-company-dark mb-1.5">How It Works</label>
                <textarea value={formData.howItWorks} onChange={e => handleChange('howItWorks', e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-company-purple outline-none h-32" />
              </div>
            </div>
          )}

          {activeTab === 'features' && <FeatureEditor items={formData.features || []} onChange={items => handleChange('features', items)} />}
          {activeTab === 'capabilities' && <CapabilityEditor items={formData.capabilities || []} onChange={items => handleChange('capabilities', items)} />}
          {activeTab === 'usecases' && <UseCaseEditor items={formData.useCases || []} onChange={items => handleChange('useCases', items)} />}
          {activeTab === 'integrations' && <IntegrationEditor items={formData.integrations || []} onChange={items => handleChange('integrations', items)} />}
          {activeTab === 'json-import' && (
            <JsonImportPanel
              formData={formData}
              onApplyJson={handleApplyJson}
              onMediaLinked={handleMediaLinked}
              onSwitchTab={setActiveTab}
            />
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
      className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all text-left ${isActive ? 'bg-white shadow-sm text-company-purple border border-gray-200/60' : 'text-gray-500 hover:bg-gray-100 hover:text-company-dark'}`}
    >
      <Icon size={18} className={isActive ? 'text-company-purple' : 'text-gray-400'} />
      {label}
    </button>
  );
}
