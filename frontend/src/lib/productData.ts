import type { Product } from '../types/product';

/**
 * Safely parses a JSON string or returns the array if it's already an object
 */
export function parseProductArray<T>(data: any, fallback: T[] = []): T[] {
  if (!data) return fallback;
  if (Array.isArray(data)) return data;
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch (e) {
      console.warn("Failed to parse array data", data);
      return fallback;
    }
  }
  return fallback;
}

export function parseMediaRef(data: any): any {
  if (!data) return undefined;
  if (typeof data === 'object') return data;
  try {
    return JSON.parse(data);
  } catch (e) {
    return undefined;
  }
}

/**
 * Serializes an array to a JSON string for Google Sheets compatibility
 */
export function serializeProductArray<T>(data: T[]): string {
  if (!data || !Array.isArray(data)) return '[]';
  return JSON.stringify(data);
}

/**
 * Normalizes a product object received from the backend, ensuring all array fields
 * are properly parsed into JavaScript arrays.
 */
export function normalizeProduct(raw: any): Product {
  return {
    ...raw,
    featured: String(raw.featured).toLowerCase() === 'true',
    features: parseProductArray(raw.features),
    capabilities: parseProductArray(raw.capabilities),
    useCases: parseProductArray(raw.useCases),
    industries: parseProductArray(raw.industries),
    technologies: parseProductArray(raw.technologies),
    integrations: parseProductArray(raw.integrations),
    benefits: parseProductArray(raw.benefits),
    logo: parseMediaRef(raw.logo),
    hero: parseMediaRef(raw.hero),
    thumbnail: parseMediaRef(raw.thumbnail),
    screenshots: parseProductArray(raw.screenshots),
    diagrams: parseProductArray(raw.diagrams)
  };
}

/**
 * Normalizes an array of products
 */
export function normalizeProductList(rawList: any[]): Product[] {
  if (!Array.isArray(rawList)) return [];
  return rawList.map(normalizeProduct);
}
