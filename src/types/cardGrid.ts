import { CMSActionItem, CMSImagePayload } from "./cms";

interface CardGridItem {
  id: string;
  title: string;
  description?: string;
  price?: string;
  image?: CMSImagePayload;
  action?: CMSActionItem;
}

export interface CardGridBlockProps {
  blockData: {
    id?: string;
    blockType: 'cardGrid';
    eyebrow?: string;
    title?: string;
    cards: CardGridItem[];
    contractVersion?: string;
  };
}