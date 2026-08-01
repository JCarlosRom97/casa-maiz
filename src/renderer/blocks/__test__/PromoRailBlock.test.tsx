import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Linking } from 'react-native';
import { PromoRailBlock } from '../PromoRailBlock';
import { resolveDestination } from '../../../navigation/DestinationResolver';
import { PromoRailBlockProps } from '../../../types/promoRail';

// 1. Mock React Navigation
const mockNavigate = jest.fn();
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
  }),
}));

// 2. Mock DestinationResolver
jest.mock('../../../navigation/DestinationResolver', () => ({
  resolveDestination: jest.fn(),
}));

describe('PromoRailBlock', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Strict typed mock data matching the component interface
  const mockBlockData: PromoRailBlockProps['blockData'] = {
    id: 'test-promo-rail-01',
    blockType: 'promoRail',
    title: 'Featured Offers',
    contractVersion: 'v1',
    promotions: [
      {
        id: 'promo-1',
        eyebrow: 'Exclusive',
        title: 'Free Delivery Weekend',
        description: 'Get free shipping on all orders over $200.',
        mobileImage: {
          sizes: {
            medium: {
              url: 'https://example.com/promo-mobile.jpg',
              width: 0,
              height: 0,
            },
          },
          alt: 'Delivery scooter banner',
          url: '',
        },
        cta: {
          label: 'Claim Offer',
          destination: { path: '/offers/free-delivery' },
        },
      },
      {
        id: 'promo-2',
        title: 'Summer Combo',
        desktopImage: {
          url: 'https://example.com/promo-desktop.jpg',
        },
        cta: {
          label: 'Order Now',
          href: 'https://example.com/summer-combo',
        },
      },
    ],
  };

  it('should return null if blockData is not provided', async () => {
    // @ts-ignore - Intentionally testing missing data at runtime
    const { queryByText } = await render(<PromoRailBlock blockData={undefined} />);
    expect(queryByText('Featured Offers')).toBeNull();
  });

  it('should return null if promotions array is empty or missing', async () => {
    const emptyData: PromoRailBlockProps['blockData'] = {
      id: 'test-promo-rail-02',
      blockType: 'promoRail',
      title: 'Empty Rail',
      promotions: [],
    };

    const { queryByText } = await render(<PromoRailBlock blockData={emptyData} />);
    expect(queryByText('Empty Rail')).toBeNull();
  });

  it('should render section title and promotion cards correctly', async () => {
    const { getByText } = await render(<PromoRailBlock blockData={mockBlockData} />);

    // Validate main section title
    expect(getByText('Featured Offers')).toBeTruthy();

    // Validate first promotion card details
    expect(getByText('Free Delivery Weekend')).toBeTruthy();
    expect(getByText('Get free shipping on all orders over $200.')).toBeTruthy();

    // Validate second promotion card details (minimal data / desktop fallback)
    expect(getByText('Summer Combo')).toBeTruthy();
  });

  it('should trigger internal navigation when an internal CTA destination is pressed', async () => {
    (resolveDestination as jest.Mock).mockReturnValue({
      type: 'internal',
      routeName: 'OfferDetailScreen',
      params: { id: 'free-delivery' },
    });

    const { getByText } = await render(<PromoRailBlock blockData={mockBlockData} />);

    fireEvent.press(getByText('Claim Offer'));

    expect(resolveDestination).toHaveBeenCalledWith('/offers/free-delivery');
    expect(mockNavigate).toHaveBeenCalledWith('OfferDetailScreen', { id: 'free-delivery' });
  });

  it('should trigger Linking.openURL when an external CTA href is pressed', async () => {
    const openURLSpy = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);

    (resolveDestination as jest.Mock).mockReturnValue({
      type: 'external',
      url: 'https://example.com/summer-combo',
    });

    const { getByText } = await render(<PromoRailBlock blockData={mockBlockData} />);

    fireEvent.press(getByText('Order Now'));

    expect(resolveDestination).toHaveBeenCalledWith('https://example.com/summer-combo');
    expect(openURLSpy).toHaveBeenCalledWith('https://example.com/summer-combo');

    openURLSpy.mockRestore();
  });
});