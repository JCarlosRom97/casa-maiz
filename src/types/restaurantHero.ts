import { CMSImagePayload, CMSActionItem } from "./cms";

export interface RestaurantHeroBlockProps {
  blockData: {
    id?: string;
    blockType: 'restaurantHero';
    eyebrow?: string;
    headline?: string;
    description?: string;
    image?: CMSImagePayload;
    actions?: CMSActionItem[];
    contractVersion?: string;
  };
}