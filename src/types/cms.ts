import { ImageBlockInterface } from "./image";

export interface LexicalNode {
  type: string;
  text?: string;
  children?: LexicalNode[];
  fields?: Record<string, any>;
  [key: string]: any;
}

export interface RichTextCaption {
  root: LexicalNode;
}

// --- Media ---

export interface MediaImage {
  id: string;
  url: string;
  alt: string;
  caption?: RichTextCaption;
  sizes?: Record<string, { url: string; width: number; height: number }>;
  [key: string]: any;
}

// --- Bloques de Layout (Discriminated Union) ---

export interface BaseBlock {
  id: string;
  channels: ('web' | 'ios' | 'android')[];
  contractVersion?: string;
}

export interface TextBlock extends BaseBlock {
  blockType: 'textBlock';
  eyebrow?: string;
  heading: string;
  body: string;
  alignment: 'center' | 'left' | 'right';
}

export interface CardGridBlock extends BaseBlock {
  blockType: 'cardGrid';
  eyebrow?: string;
  title: string;
  cards: Array<{
    id: string;
    title: string;
    description: string;
    price: string;
    image: MediaImage;
  }>;
}

export interface RestaurantCTABlock extends BaseBlock {
  blockType: 'restaurantCTA';
  headline: string;
  description: string;
  label: string;
  destination: {
    key: string;
    label: string;
    path: string;
    supportedPlatforms: string[];
  };
  href: string;
  tone: string;
}

export interface RestaurantHeroBlock extends BaseBlock {
  blockType: 'restaurantHero';
  eyebrow?: string;
  headline?: string;
  description?: string;
  image?: CMSImagePayload;
  actions?: CMSActionItem[];
  contractVersion?: string;
}


export interface PromoRailBlock extends BaseBlock {
  blockType: 'promoRail';
  title: string;
  promotions: any[];
}



export interface PrivacyPolicyData {
  title: string;
  summary?: string;
  effectiveAt?: string;
  content: {
    root: LexicalNode;
  };
}

export type LayoutBlock =
  | TextBlock
  | CardGridBlock
  | RestaurantCTABlock
  | RestaurantHeroBlock
  | PromoRailBlock
  | ImageBlockInterface



export interface CMSPageData {
  id: string;
  indexable?: boolean;
  layout: LayoutBlock[]; // 👈 Agrega esta propiedad
}


interface CMSImageSize {
  url: string;
  width: number;
  height: number;
}

export interface CMSImagePayload {
  url: string;
  alt?: string;
  sizes?: {
    small?: CMSImageSize;
    medium?: CMSImageSize;
    large?: CMSImageSize;
  };
}

export interface CMSDestination {
  key?: string;
  label?: string;
  path?: string;
  supportedPlatforms?: string[];
}

export interface CMSActionItem {
  label: string;
  destination?: {
    path?: string;
  };
  href?: string;
}

/**
 * Standard Envelope structure returned by Casa Maíz API endpoints.
 */
export interface CMSResponseEnvelope<T> {
  contractVersion: string;
  nextChangeAt?: string;
  data: T;
  preview?: boolean;
  resolvedContext: {
    appVersion: string;
    market: string;
    authenticationState: string;
    now: string;
    platform: 'ios' | 'android';
  };
}

export interface ApiResponse extends CMSResponseEnvelope<CMSPageData> {}
