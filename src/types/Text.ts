export interface TextBlockProps {
  blockData: {
    id?: string;
    blockType: 'textBlock';
    channels?: string[];
    eyebrow?: string;
    heading?: string;
    body?: string;
    alignment?: 'left' | 'center' | 'right';
    contractVersion?: string;
  };
}