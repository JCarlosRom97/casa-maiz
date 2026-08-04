interface PromotionImage {
  url?: string;
  sizes?: {
    medium?: {
      url?: string;
    };
  };
}

interface PromotionCTA {
  label: string;
  destination?: {
    path?: string;
  };
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  eyebrow?: string;
  placement: string;
  priority?: number;
  mobileImage?: PromotionImage;
  desktopImage?: PromotionImage;
  cta?: PromotionCTA;
}

export interface PromotionCardProps {
  promotion: Promotion;
}