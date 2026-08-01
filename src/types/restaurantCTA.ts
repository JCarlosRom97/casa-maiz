import { CMSDestination } from "./cms";

export interface RestaurantCTABlockProps {
  blockData: {
    id?: string;
    blockType: 'restaurantCTA';
    channels?: string[];
    headline: string;
    description?: string;
    label: string;
    destination?: CMSDestination;
    href?: string;
    tone?: 'tomato' | 'dark' | 'light' | string;
    contractVersion?: string;
  };
}