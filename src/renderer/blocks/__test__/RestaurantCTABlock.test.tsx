import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Linking } from 'react-native';
import { RestaurantCTABlock } from '../RestaurantCTABlock';
import { resolveDestination } from '../../../navigation/DestinationResolver';
import { RestaurantCTABlockProps } from '../../../types/restaurantCTA'; 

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

describe('RestaurantCTABlock', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Strict typed mock data matching the component interface
  const mockBlockData: RestaurantCTABlockProps['blockData'] = {
    id: 'test-restaurant-cta-01',
    blockType: 'restaurantCTA',
    contractVersion: '1.1',
    headline: 'Special Restaurant Offer',
    description: 'Order today and get free delivery on your favorite meals.',
    label: 'Order Now',
    tone: 'tomato',
    destination: { path: '/menu/special' },
  };

  it('should return null if blockData is not provided', async () => {
    // @ts-ignore - Intentionally testing missing data at runtime
    const { queryByText } = await render(<RestaurantCTABlock blockData={undefined} />);
    expect(queryByText('Special Restaurant Offer')).toBeNull();
  });

  it('should render headline, description, and action label correctly', async () => {
    const { getByText } = await render(<RestaurantCTABlock blockData={mockBlockData} />);

    // Validate main elements render properly
    expect(getByText('Special Restaurant Offer')).toBeTruthy();
    expect(getByText('Order today and get free delivery on your favorite meals.')).toBeTruthy();
    expect(getByText('Order Now')).toBeTruthy();
  });

  it('should trigger internal navigation when an internal destination is pressed', async () => {
    (resolveDestination as jest.Mock).mockReturnValue({
      type: 'internal',
      routeName: 'MenuScreen',
      params: { category: 'special' },
    });

    const { getByText } = await render(<RestaurantCTABlock blockData={mockBlockData} />);

    fireEvent.press(getByText('Order Now'));

    expect(resolveDestination).toHaveBeenCalledWith('/menu/special');
    expect(mockNavigate).toHaveBeenCalledWith('MenuScreen', { category: 'special' });
  });

  it('should trigger Linking.openURL when an external href link is pressed', async () => {
    const openURLSpy = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);

    const externalData: RestaurantCTABlockProps['blockData'] = {
      ...mockBlockData,
      destination: undefined,
      href: 'https://example.com/external-menu',
    };

    (resolveDestination as jest.Mock).mockReturnValue({
      type: 'external',
      url: 'https://example.com/external-menu',
    });

    const { getByText } = await render(<RestaurantCTABlock blockData={externalData} />);

    fireEvent.press(getByText('Order Now'));

    expect(resolveDestination).toHaveBeenCalledWith('https://example.com/external-menu');
    expect(openURLSpy).toHaveBeenCalledWith('https://example.com/external-menu');

    openURLSpy.mockRestore();
  });
});