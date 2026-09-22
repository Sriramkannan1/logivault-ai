import type { MediaReference } from './media';

export interface CompanyProfile {
  id: string;

  name: string;
  shortDescription: string;
  description: string;

  founder: {
    name: string;
    role: string;
    bio?: string;
    image?: MediaReference;
  };

  vision: string;
  mission?: string;
  philosophy?: string;

  email: string;

  socialLinks: {
    linkedin?: string;
    github?: string;
    x?: string;
    youtube?: string;
    instagram?: string;
  };

  seo?: {
    title?: string;
    description?: string;
  };

  updatedAt: string;
}
