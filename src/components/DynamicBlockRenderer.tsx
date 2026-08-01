import React from 'react';
import { LayoutBlock } from '../types/cms';
import { PromoRailBlock } from '../renderer/blocks/PromoRailBlock';
import { RestaurantCTABlock } from '../renderer/blocks/RestaurantCTABlock';
import { TextBlock } from '../renderer/blocks/TextBlock';
import { CardGridBlock } from '../renderer/blocks/CardGridBlock';
import ImageBlock from '../renderer/blocks/ImageBlock';
import { RestaurantHeroBlock } from '../renderer/blocks/RestaurantHeroBlock';

interface DynamicBlockRendererProps {
  block: LayoutBlock;
}

/**
 * Factory component that dynamically maps CMS block payloads to their UI implementations.
 * Wrapped in React.memo to prevent unnecessary re-renders during parent list virtualization.
 */
export const DynamicBlockRenderer: React.FC<DynamicBlockRendererProps> = React.memo(({ block }) => {
  const renderContent = () => {
    console.log(block);
    
    switch (block.blockType) {
      case 'restaurantHero':
        return <RestaurantHeroBlock blockData={block} />
      case 'promoRail':
        return <PromoRailBlock blockData={block} />;
      case 'restaurantCTA':
        return <RestaurantCTABlock blockData={block} />;
      case 'textBlock':
        return <TextBlock blockData={block} />;
      case 'cardGrid':
        return <CardGridBlock blockData={block} />;
      case 'imageBlock':
        return <ImageBlock blockData={block} />;

      default:
        // Safely ignore unknown/unsupported server blocks to ensure forward compatibility
        return null;
    }
  };

  return renderContent();
});