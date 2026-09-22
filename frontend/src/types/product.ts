export interface ProductFeature {
  id: string;
  title: string;
  description: string;
  icon?: string;
  displayOrder: number;
}

export interface ProductCapability {
  id: string;
  title: string;
  description: string;
  displayOrder: number;
}

export interface ProductUseCase {
  id: string;
  title: string;
  description: string;
  audience: string;
  outcome: string;
  displayOrder: number;
}

export interface ProductIndustry {
  id: string; // ID of an industry from the Industries CMS
  name?: string; // Cache the name for easy rendering without full join
}

export interface ProductTechnology {
  id: string;
  name: string;
  category: string;
  description?: string;
}

export interface ProductIntegration {
  id: string;
  name: string;
  description?: string;
  url?: string;
}

export interface ProductBenefit {
  id: string;
  title: string;
  description: string;
  displayOrder: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  shortDescription: string;
  longDescription?: string;
  category: string;
  status: 'DRAFT' | 'PUBLISHED';
  visibility: 'PRIVATE' | 'PUBLIC';
  featured: boolean;
  displayOrder: number;

  problemStatement: string;
  solution: string;
  howItWorks: string;

  features: ProductFeature[];
  capabilities: ProductCapability[];
  useCases: ProductUseCase[];
  industries: ProductIndustry[];
  technologies: ProductTechnology[];
  integrations: ProductIntegration[];
  benefits: ProductBenefit[];

  logo?: import('./media').MediaReference;
  hero?: import('./media').MediaReference;
  thumbnail?: import('./media').MediaReference;
  screenshots?: import('./media').MediaReference[];
  diagrams?: import('./media').MediaReference[];

  websiteUrl?: string;
  documentationUrl?: string;
  githubUrl?: string;
  demoUrl?: string;

  seoTitle?: string;
  seoDescription?: string;

  createdAt?: string;
  updatedAt?: string;
}
