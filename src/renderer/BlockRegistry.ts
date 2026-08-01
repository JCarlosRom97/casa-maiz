import React from 'react';
import { TextBlock } from './blocks/TextBlock';
import { UnknownBlock } from './blocks/UnknownBlock';
import { RestaurantHeroBlock } from './blocks/RestaurantHeroBlock';
import { CardGridBlock } from './blocks/CardGridBlock';
import { CarouselBlock } from './blocks/CarouselBlock';
import { PromoRailBlock } from './blocks/PromoRailBlock';
import { RestaurantCTABlock } from './blocks/RestaurantCTABlock';

/**
 * Type definition for any CMS block component managed by the registry.
 */
export type CMSBlockComponent = React.FC<{ blockData: any }>;

/**
 * Centralized component registry mapping CMS discriminator keys to UI block implementations.
 * Enables server-driven layout composition without tight coupling to specific component classes.
 */
const registry: Record<string, CMSBlockComponent> = {
  textBlock: TextBlock,
  restaurantHero: RestaurantHeroBlock,
  cardGrid: CardGridBlock,
  carousel: CarouselBlock,
  promoRail: PromoRailBlock,
  restaurantCTA: RestaurantCTABlock,
};

/**
 * Resolves a CMS discriminator string into its corresponding React React Native component.
 * Implements a defensive fallback (`UnknownBlock`) when encountering unsupported or newly introduced block types.
 *
 * @param blockType - The raw discriminator string received from the CMS payload (e.g., 'restaurantHero').
 * @returns The matched React component or the fallback component for safe rendering.
 */
export const getBlockComponent = (blockType: string): CMSBlockComponent => {
  return registry[blockType] || UnknownBlock;
};