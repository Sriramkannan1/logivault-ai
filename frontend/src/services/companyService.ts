import type { CompanyProfile } from '../types/company';

// Local mock data
let mockCompany: CompanyProfile = {
  id: 'company-primary',
  name: 'LogivaultAI',
  shortDescription: 'Building focused intelligent products for real-world problems.',
  description: 'We are a technology company dedicated to creating AI-driven solutions that scale effortlessly.',
  founder: {
    name: 'Sriram K',
    role: 'Founder, LogivaultAI',
  },
  vision: '',
  mission: '',
  philosophy: '',
  email: 'info.logivaultai@gmail.com',
  socialLinks: {},
  updatedAt: new Date().toISOString()
};

export const companyService = {
  async getCompany(token?: string): Promise<CompanyProfile> {
    if (import.meta.env.MODE === 'development' && import.meta.env.VITE_USE_MOCK_API === 'true') {
      return JSON.parse(JSON.stringify(mockCompany));
    }
    
    const url = import.meta.env.VITE_LOGIVAULT_API_URL;
    const action = token ? 'adminCompany' : 'getCompany';
    const authParam = token ? `&token=${token}` : '';
    
    const response = await fetch(`${url}?action=${action}${authParam}`);
    const result = await response.json();
    
    if (result.status === 'success') {
      // Normalize single result row or null
      if (result.data && result.data.length > 0) {
        return normalizeCompany(result.data[0]);
      }
      return mockCompany; // fallback to default shape if empty
    }
    throw new Error(result.message || 'Failed to fetch company profile');
  },

  async updateCompany(token: string, payload: Partial<CompanyProfile>): Promise<CompanyProfile> {
    if (import.meta.env.MODE === 'development' && import.meta.env.VITE_USE_MOCK_API === 'true') {
      mockCompany = { ...mockCompany, ...payload, updatedAt: new Date().toISOString() };
      return new Promise(resolve => setTimeout(() => resolve(JSON.parse(JSON.stringify(mockCompany))), 600));
    }

    const url = import.meta.env.VITE_LOGIVAULT_API_URL;
    const response = await fetch(url, {
      method: 'POST',
      body: JSON.stringify({
        action: 'updateCompany',
        token,
        payload
      })
    });
    
    const result = await response.json();
    if (result.status === 'success') {
      return normalizeCompany(result.data);
    }
    throw new Error(result.message || 'Failed to update company profile');
  }
};

function normalizeCompany(raw: any): CompanyProfile {
  // Safe JSON parsing for object fields
  const parseObj = (val: any) => {
    if (!val) return {};
    if (typeof val === 'object') return val;
    try { return JSON.parse(val); } catch { return {}; }
  };
  
  return {
    id: raw.id || 'company-primary',
    name: raw.name || 'LogivaultAI',
    shortDescription: raw.shortDescription || '',
    description: raw.description || '',
    founder: parseObj(raw.founder),
    vision: raw.vision || '',
    mission: raw.mission || '',
    philosophy: raw.philosophy || '',
    email: raw.email || 'info.logivaultai@gmail.com',
    socialLinks: parseObj(raw.socialLinks),
    seo: parseObj(raw.seo),
    updatedAt: raw.updatedAt || new Date().toISOString(),
  };
}
