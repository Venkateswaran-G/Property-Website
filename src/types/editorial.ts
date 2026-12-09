export interface CuratedExperience {
  id: string;
  title: string;
  category: string;
  region: string;
  duration: string;
  description: string;
  image: string;
}

export interface DestinationGuide {
  id: string;
  region: string;
  subtitle: string;
  villaCount: number;
  description: string;
  highlights: string[];
  image: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  content: string[];
  coverImage: string;
  author: string;
}

export interface GuestTestimonial {
  id: string;
  quote: string;
  guestName: string;
  origin: string;
  villaName: string;
  stayPeriod: string;
}
