import { CMSImagePayload } from "./cms";

export interface CarouselSlideItem {
  id: string;
  title: string;
  description?: string;
  image?: CMSImagePayload;
}

export interface CarouselBlockProps {
  blockData: {
    id?: string;
    blockType: 'carousel';
    channels?: string[];
    title?: string;
    slides: CarouselSlideItem[];
    contractVersion?: string;
  };
}
