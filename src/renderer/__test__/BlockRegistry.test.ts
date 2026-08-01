import { getBlockComponent } from '../BlockRegistry';

// Import the actual components to verify the registry returns the correct references
import { TextBlock } from '../blocks/TextBlock';
import { RestaurantHeroBlock } from '../blocks/RestaurantHeroBlock';
import { CardGridBlock } from '../blocks/CardGridBlock';
import { CarouselBlock } from '../blocks/CarouselBlock';
import { PromoRailBlock } from '../blocks/PromoRailBlock';
import { RestaurantCTABlock } from '../blocks/RestaurantCTABlock';
import { UnknownBlock } from '../blocks/UnknownBlock';

jest.mock('@react-navigation/native', () => {
  return {
    useNavigation: () => ({
      navigate: jest.fn(),
      goBack: jest.fn(),
      setParams: jest.fn(),
    }),
  };
});

describe('BlockRegistry - getBlockComponent', () => {
  describe('Valid Block Mappings', () => {
    it('should return TextBlock for the "textBlock" key', () => {
      expect(getBlockComponent('textBlock')).toBe(TextBlock);
    });

    it('should return RestaurantHeroBlock for the "restaurantHero" key', () => {
      expect(getBlockComponent('restaurantHero')).toBe(RestaurantHeroBlock);
    });

    it('should return CardGridBlock for the "cardGrid" key', () => {
      expect(getBlockComponent('cardGrid')).toBe(CardGridBlock);
    });

    it('should return CarouselBlock for the "carousel" key', () => {
      expect(getBlockComponent('carousel')).toBe(CarouselBlock);
    });

    it('should return PromoRailBlock for the "promoRail" key', () => {
      expect(getBlockComponent('promoRail')).toBe(PromoRailBlock);
    });

    it('should return RestaurantCTABlock for the "restaurantCTA" key', () => {
      expect(getBlockComponent('restaurantCTA')).toBe(RestaurantCTABlock);
    });
  });

  describe('Fallback Mechanism', () => {
    it('should return UnknownBlock for an unrecognized block type', () => {
      const Component = getBlockComponent('NEW_FEATURE_BLOCK');
      expect(Component).toBe(UnknownBlock);
    });

    it('should return UnknownBlock if the block type is an empty string', () => {
      const Component = getBlockComponent('');
      expect(Component).toBe(UnknownBlock);
    });

    it('should return UnknownBlock if the block type is undefined or null', () => {
      // @ts-ignore - Intentionally simulating bad runtime data from an API payload
      expect(getBlockComponent(undefined)).toBe(UnknownBlock);
      
      // @ts-ignore
      expect(getBlockComponent(null)).toBe(UnknownBlock);
    });
  });
});