export type VideoCategory =
  | 'All'
  | 'YouTube'
  | 'Shorts & Reels'
  | 'Brand & Ads'
  | 'Podcast'
  | 'Messho'
  | 'Flipkart';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<VideoCategory, 'All'>;
  thumbnailUrl: string;
  youtubeId?: string;
  views?: string;
  retention?: string;
  clientName: string;
  description: string;
  aspectRatio: '16:9' | '9:16';
  featured?: boolean;
  tags: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  descriptor: string;
  price: string;
  originalPrice?: string;
  detail: string;
  features: string[];
  featureNote?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  role: string;
  channelOrBrand: string;
  avatarUrl: string;
  stat: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
}

export interface ProfileData {
  name: string;
  role: string;
  headlinePart1: string;
  headlineHighlight: string;
  bio: string;
  experienceYears: number;
  videosEdited: number;
  totalViews: string;
  creatorsWorkedWith: number;
  email: string;
  location: string;
  availability: string;
  turnaroundTime: string;
  instagramHandle: string;
  youtubeChannel: string;
  xHandle: string;
  linkedinUrl: string;
  heroImageUrl: string;
  showreelYoutubeId: string;
}
