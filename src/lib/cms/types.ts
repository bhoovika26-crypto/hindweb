export type MediaSourceStatus = 'placeholder' | 'ai_generated' | 'original';

export interface MediaAsset {
  id: string;
  fileName: string;
  url: string;
  title: string;
  description: string;
  caption: string;
  altText: string;
  category: string;
  associatedTarget: string;
  aspectRatio: string;
  focalPoint: string;
  displayOrder: number;
  sourceStatus: MediaSourceStatus;
  width: number;
  height: number;
  createdAt: string;
  versions?: Array<{
    url: string;
    replacedAt: string;
    note: string;
  }>;
}

export interface PageSectionContent {
  heading?: string;
  subheading?: string;
  eyebrow?: string;
  body?: string;
  caption?: string;
  ctaPrimaryLabel?: string;
  ctaPrimaryHref?: string;
  ctaSecondaryLabel?: string;
  ctaSecondaryHref?: string;
  mediaId?: string;
  secondaryMediaId?: string;
  items?: Array<{
    id: string;
    title: string;
    subtitle?: string;
    description: string;
    mediaId?: string;
    galleryMediaIds?: string[];
    hiddenGalleryMediaIds?: string[];
    isVisible?: boolean;
    href?: string;
    badge?: string;
  }>;
}

export interface PageSection {
  id: string;
  pageId: string;
  sectionKey: string;
  label: string;
  displayOrder: number;
  isVisible: boolean;
  backgroundToken: 'sage-mist' | 'pebble-beige' | 'deep-charcoal' | 'earth-brown' | 'ivory-linen';
  draft: PageSectionContent;
  published: PageSectionContent;
  updatedAt: string;
}

export interface WebsitePage {
  id: string;
  slug: string;
  title: string;
  isPublished: boolean;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  heroMediaId: string;
  displayOrder: number;
  isPublished: boolean;
}

export interface TeakGradeRow {
  grade: string;
  bestFor: string;
}

export interface ProductSpecificationRow {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  categoryId: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  applications: string[];
  grades: TeakGradeRow[];
  specifications: ProductSpecificationRow[];
  mediaIds: string[];
  featuredMediaId: string;
  isAvailable: boolean;
  isPublished: boolean;
  displayOrder: number;
}

export interface WoodSpecies {
  id: string;
  name: string;
  summary: string;
  strengthDurability: string;
  lookDescription: string;
  budgetTier: string;
  bestFor: string;
  availableForms: string[];
  primaryMediaId: string;
  grainMediaId: string;
  displayOrder: number;
}

export interface HeroStage {
  id: string;
  stageNumber: number;
  title: string;
  subtitle: string;
  description: string;
  mediaId: string;
  isVisible: boolean;
  displayOrder: number;
}

export interface BlogArticle {
  id: string;
  urlPath: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  coverMediaId: string;
  seoTitle: string;
  metaDescription: string;
  readingMinutes: number;
  status: 'draft' | 'published';
  publishedAt: string;
  updatedAt: string;
  relatedProductLinks?: Array<{ label: string; href: string }>;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  showOnHomepage: boolean;
  displayOrder: number;
  isPublished: boolean;
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  city: string;
  quote: string;
  isPublished: boolean;
  createdAt: string;
}

export type EnquiryStatus = 'New' | 'Contacted' | 'Quotation Sent' | 'Completed' | 'Closed';

export interface EnquiryItem {
  id: string;
  fullName: string;
  mobile: string;
  email: string;
  productCategory: string;
  specificProduct: string;
  quantity: string;
  deliveryLocation: string;
  message: string;
  attachmentUrl?: string;
  attachmentName?: string;
  status: EnquiryStatus;
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface SeoRecord {
  pagePath: string;
  seoTitle: string;
  metaDescription: string;
  ogMediaId: string;
  canonicalUrl: string;
  isProtected: boolean;
}

export interface UrlRedirect {
  id: string;
  sourcePath: string;
  destinationPath: string;
  statusCode: number;
}

export interface BusinessSettings {
  companyName: string;
  establishedYear: string;
  tagline: string;
  phonePrimary: string;
  phoneSecondary: string;
  email: string;
  whatsappNumber: string;
  address: string;
  openingHours: string;
  mapEmbedUrl: string;
  directionsUrl: string;
  instagramUrl: string;
  facebookUrl: string;
}

export interface AppearanceSettings {
  logoMediaId: string;
  faviconUrl: string;
  defaultOgMediaId: string;
  animationSpeed: 'slow' | 'balanced' | 'fast';
  heroPosterMediaId: string;
  mobileHeroMediaId: string;
  heroVideoUrl: string;
  promotionalBanner: string;
  footerNote: string;
  brandMediaIds?: Record<string, string>;
}

export interface ContentRevision {
  id: string;
  entityType: 'section' | 'product' | 'article' | 'faq' | 'settings';
  entityId: string;
  label: string;
  snapshot: unknown;
  createdAt: string;
}

export interface CmsStore {
  media: MediaAsset[];
  pages: WebsitePage[];
  sections: PageSection[];
  categories: ProductCategory[];
  products: ProductItem[];
  woodSpecies: WoodSpecies[];
  heroStages: HeroStage[];
  articles: BlogArticle[];
  faqs: FaqItem[];
  testimonials: TestimonialItem[];
  enquiries: EnquiryItem[];
  seo: SeoRecord[];
  redirects: UrlRedirect[];
  business: BusinessSettings;
  appearance: AppearanceSettings;
  revisions: ContentRevision[];
}
