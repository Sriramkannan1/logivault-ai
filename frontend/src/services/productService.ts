import type { Product } from '../types/product';

const API_URL = import.meta.env.VITE_LOGIVAULT_API_URL;

function parseArrayField<T>(val: any, fallback: T[] = []): T[] {
  if (!val) return fallback;
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') {
    try {
      return JSON.parse(val);
    } catch {
      console.warn('Failed to parse array data', val);
      return fallback;
    }
  }
  return fallback;
}

function parseMediaField(val: any): any {
  if (!val) return undefined;
  if (typeof val === 'object') return val;
  if (typeof val === 'string') {
    if (val.startsWith('{') || val.startsWith('[')) {
      try {
        return JSON.parse(val);
      } catch {
        return { mediaId: '', url: val };
      }
    }
    return { mediaId: '', url: val };
  }
  return undefined;
}

export function normalizeProduct(raw: any): Product {
  const logo = parseMediaField(raw.logo || raw.logoUrl);
  return {
    ...raw,
    name: raw.name || '',
    slug:
      raw.slug ||
      (raw.name
        ? raw.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')
        : ''),
    shortDescription: raw.shortDescription || '',
    websiteUrl: String(raw.websiteUrl || raw.website_url || raw.website || raw.projectUrl || '').trim(),
    documentationUrl: String(
      raw.documentationUrl || raw.documentation_url || raw.docsUrl || raw.documentation || ''
    ).trim(),
    logoUrl: raw.logoUrl || (typeof raw.logo === 'string' ? raw.logo : raw.logo?.url) || '',
    featured: String(raw.featured).toLowerCase() === 'true',
    status: raw.status || 'PUBLISHED',
    visibility: raw.visibility || 'PUBLIC',
    displayOrder: typeof raw.displayOrder === 'number' ? raw.displayOrder : 0,
    features: parseArrayField(raw.features),
    capabilities: parseArrayField(raw.capabilities),
    useCases: parseArrayField(raw.useCases),
    integrations: parseArrayField(raw.integrations),
    logo,
    hero: parseMediaField(raw.hero),
    thumbnail: parseMediaField(raw.thumbnail),
    screenshots: parseArrayField(raw.screenshots),
    diagrams: parseArrayField(raw.diagrams),
  };
}

export function normalizeProducts(list: any): Product[] {
  return Array.isArray(list) ? list.map(normalizeProduct) : [];
}

export function parseGoogleDriveUrl(url: string) {
  if (!url || typeof url !== 'string') {
    return { isValid: false, originalUrl: url || '', error: 'URL is required' };
  }
  const trimmed = url.trim();
  const fileMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch?.[1]) return { isValid: true, fileId: fileMatch[1], originalUrl: trimmed };
  const idParamMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idParamMatch?.[1]) return { isValid: true, fileId: idParamMatch[1], originalUrl: trimmed };
  const dMatch = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (dMatch?.[1]) return { isValid: true, fileId: dMatch[1], originalUrl: trimmed };
  if (/^[a-zA-Z0-9_-]{20,50}$/.test(trimmed)) {
    return { isValid: true, fileId: trimmed, originalUrl: trimmed };
  }
  return {
    isValid: false,
    originalUrl: trimmed,
    error: 'Invalid Google Drive file URL. Expected format: https://drive.google.com/file/d/FILE_ID/view',
  };
}

export function getDirectImageUrl(input: any): string {
  if (!input) return '';
  const url = typeof input === 'object' ? input.url || '' : input;
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:') ||
    (!trimmed.includes('drive.google.com') &&
      !trimmed.includes('googleusercontent.com') &&
      trimmed.startsWith('http'))
  ) {
    return trimmed;
  }
  const parsed = parseGoogleDriveUrl(trimmed);
  if (parsed.isValid && parsed.fileId) {
    return `https://lh3.googleusercontent.com/d/${parsed.fileId}`;
  }
  return trimmed;
}

export const productService = {
  async getPublishedProducts(): Promise<Product[]> {
    try {
      const response = await fetch(`${API_URL}?action=products`);
      const result = await response.json();
      if (result.status === 'success' && Array.isArray(result.data)) {
        return normalizeProducts(result.data).filter(
          (p) => p.status === 'PUBLISHED' && p.visibility !== 'PRIVATE'
        );
      }
      return [];
    } catch (err) {
      console.warn('Error fetching published products:', err);
      return [];
    }
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    const targetSlug = slug.trim().toLowerCase();
    try {
      const response = await fetch(`${API_URL}?action=product&slug=${encodeURIComponent(slug)}`);
      const result = await response.json();
      if (result.status === 'success' && result.data) {
        return normalizeProduct(result.data);
      }
    } catch (err) {
      console.warn(`Error fetching product by slug ${slug}:`, err);
    }

    // Fallback: match against normalized published products (handles missing/empty slug cells in Sheets)
    try {
      const published = await this.getPublishedProducts();
      return (
        published.find(
          (p) => p.slug.trim().toLowerCase() === targetSlug
        ) || null
      );
    } catch {
      return null;
    }
  },

  async getAdminProducts(token: string): Promise<Product[]> {
    try {
      const response = await fetch(`${API_URL}?action=adminProducts&token=${encodeURIComponent(token)}`);
      const result = await response.json();
      if (result.status === 'success' && Array.isArray(result.data)) {
        return normalizeProducts(result.data);
      }
      return [];
    } catch (err) {
      console.warn('Error fetching admin products:', err);
      return [];
    }
  },
};
