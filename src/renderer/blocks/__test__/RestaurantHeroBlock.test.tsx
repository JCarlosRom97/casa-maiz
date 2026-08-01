import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Linking } from 'react-native';
import { RestaurantHeroBlock } from '../RestaurantHeroBlock';
import { resolveDestination } from '../../../navigation/DestinationResolver';
import { RestaurantHeroBlockProps } from '../../../types/restaurantHero';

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

describe('RestaurantHeroBlock', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Strict typed mock data matching the component interface
  const mockBlockData: RestaurantHeroBlockProps['blockData'] = {
    id: 'test-restaurant-hero-01',
    blockType: 'restaurantHero',
    contractVersion: '1.1',
    eyebrow: 'welcome',
    headline: 'Authentic Mexican Flavors',
    description: 'Experience the traditional taste of handcrafted recipes.',
    image: {
      url: 'https://example.com/hero-original.jpg',
      alt: 'Hero banner featuring fresh food',
      sizes: {
        medium: {
          url: 'https://example.com/hero-medium.jpg',
          width: 900,
          height: 506,
        },
      },
    },
    actions: [
      {
        label: 'Book Table',
        destination: { path: '/booking' },
      },
      {
        label: 'View Menu',
        href: 'https://example.com/menu',
      },
    ],
  };

  it('should return null if blockData is not provided', async () => {
    // @ts-ignore - Intentionally testing missing data at runtime
    const { queryByText } = await render(<RestaurantHeroBlock blockData={undefined} />);
    expect(queryByText('Authentic Mexican Flavors')).toBeNull();
  });

  it('should render eyebrow in uppercase, headline, and description correctly', async () => {
    const { getByText } = await render(<RestaurantHeroBlock blockData={mockBlockData} />);

    // Validate uppercase eyebrow transformation
    expect(getByText('WELCOME')).toBeTruthy();
    expect(getByText('Authentic Mexican Flavors')).toBeTruthy();
    expect(getByText('Experience the traditional taste of handcrafted recipes.')).toBeTruthy();
  });

  it('should render action buttons correctly', async () => {
    const { getByText } = await render(<RestaurantHeroBlock blockData={mockBlockData} />);

    expect(getByText('Book Table')).toBeTruthy();
    expect(getByText('View Menu')).toBeTruthy();
  });

  it('should trigger internal navigation when primary action is pressed', async () => {
    (resolveDestination as jest.Mock).mockReturnValue({
      type: 'internal',
      routeName: 'BookingScreen',
      params: { table: 'reservation' },
    });

    const { getByText } = await render(<RestaurantHeroBlock blockData={mockBlockData} />);

    fireEvent.press(getByText('Book Table'));

    expect(resolveDestination).toHaveBeenCalledWith('/booking');
    expect(mockNavigate).toHaveBeenCalledWith('BookingScreen', { table: 'reservation' });
  });

  it('should trigger Linking.openURL when secondary external action is pressed', async () => {
    const openURLSpy = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);

    (resolveDestination as jest.Mock).mockReturnValue({
      type: 'external',
      url: 'https://example.com/menu',
    });

    const { getByText } = await render(<RestaurantHeroBlock blockData={mockBlockData} />);

    fireEvent.press(getByText('View Menu'));

    expect(resolveDestination).toHaveBeenCalledWith('https://example.com/menu');
    expect(openURLSpy).toHaveBeenCalledWith('https://example.com/menu');

    openURLSpy.mockRestore();
  });
});