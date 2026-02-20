export interface Contractor {
  id: string;
  initials: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  rate: number;
  rating: number;
  reviewCount: number;
  badge?: string | null;
  avatarBg?: string;
  location?: string;
  established?: string;
  verified?: boolean;
  insured?: boolean;
}

export interface Category {
  id: string;
  icon: string;
  name: string;
  count: number;
}

export interface ProjectFormData {
  title: string;
  category: string;
  description: string;
  budget: string;
  timeline: string;
  location: string;
  requirements: string[];
}