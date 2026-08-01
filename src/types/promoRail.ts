import { CMSImagePayload } from "./cms";
import { CMSDestination } from "./cms";

export interface CMSCta {
  label: string;
  destination?: CMSDestination;
  href?: string;
}

interface ExternalPromotion {
  provider?: string;
  campaignId?: string;
  trackingCode?: string;
}

export interface PromoItem {
  id: string;
  title: string;
  eyebrow?: string;
  description?: string;
  desktopImage?: CMSImagePayload;
  mobileImage?: CMSImagePayload;
  placement?: string;
  priority?: number;
  cta?: CMSCta;
  externalPromotion?: ExternalPromotion;
}

export interface PromoRailBlockProps {
  blockData: {
    id?: string;
    blockType: 'promoRail';
    channels?: string[];
    title?: string;
    promotions: PromoItem[];
    contractVersion?: string;
  };
}
