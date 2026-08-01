import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Linking } from 'react-native';
import { CardGridBlock } from '../CardGridBlock';
import { resolveDestination } from '../../../navigation/DestinationResolver';
import { CardGridBlockProps } from '../../../types/cardGrid'; 

// 1. React Navigation Mock
const mockNavigate = jest.fn();
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
  }),
}));

// 2. DestinationResolver Mock
jest.mock('../../../navigation/DestinationResolver', () => ({
  resolveDestination: jest.fn(),
}));

describe('CardGridBlock', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Strict typed
  const mockBlockData: CardGridBlockProps['blockData'] = {
    id: 'test-card-grid-01',
    blockType: 'cardGrid',
    eyebrow: 'nuestras ofertas',
    title: 'Platillos Destacados',
    contractVersion: 'v1',
    cards: [
      {
        id: '1',
        title: 'Tacos al Pastor',
        price: '$120 MXN',
        description: 'Deliciosos tacos con piña y cilantro.',
        image: {
            sizes: {
                medium: {
                    url: 'https://example.com/medium.jpg',
                    width: 0,
                    height: 0
                },
            },
            alt: 'Foto de tacos',
            url: ''
        },
        action: {
          label: 'Ordenar',
          destination: { path: '/order/tacos' },
        },
      },
      {
        id: '2',
        title: 'Guacamole Tradicional',
        image: {
          url: 'https://example.com/original.jpg',
        },
        action: {
          label: 'Ver Web',
          href: 'https://example.com/guac',
        },
      },
    ],
  };

  it('should return null if blockData is not provided', async() => {
    // @ts-ignore 
    const { queryByText } = await render(<CardGridBlock blockData={undefined} />);
    expect(queryByText('Platillos Destacados')).toBeNull();
  });

  it('should render eyebrow in uppercase and title correctly', async() => {
    const { getByText } = await render(<CardGridBlock blockData={mockBlockData} />);
    
    expect(getByText('NUESTRAS OFERTAS')).toBeTruthy();
    expect(getByText('Platillos Destacados')).toBeTruthy();
  });

  it('should render cards with titles, prices, descriptions, and handle omitted data', async() => {
    const { getByText } = await render(<CardGridBlock blockData={mockBlockData} />);

    expect(getByText('Tacos al Pastor')).toBeTruthy();
    expect(getByText('$120 MXN')).toBeTruthy();
    expect(getByText('Deliciosos tacos con piña y cilantro.')).toBeTruthy();
    
    expect(getByText('Guacamole Tradicional')).toBeTruthy();
  });

  it('should trigger internal navigation when an internal action is pressed', async() => {
    (resolveDestination as jest.Mock).mockReturnValue({
      type: 'internal',
      routeName: 'OrderScreen',
      params: { id: 'tacos' },
    });

    const { getByText } = await render(<CardGridBlock blockData={mockBlockData} />);

    fireEvent.press(getByText('Ordenar'));

    expect(resolveDestination).toHaveBeenCalledWith('/order/tacos');
    expect(mockNavigate).toHaveBeenCalledWith('OrderScreen', { id: 'tacos' });
  });

  it('should trigger Linking.openURL when an external action is pressed', async() => {
    const openURLSpy = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);

    (resolveDestination as jest.Mock).mockReturnValue({
      type: 'external',
      url: 'https://example.com/guac',
    });

    const { getByText } = await render(<CardGridBlock blockData={mockBlockData} />);

    fireEvent.press(getByText('Ver Web'));

    expect(resolveDestination).toHaveBeenCalledWith('https://example.com/guac');
    expect(openURLSpy).toHaveBeenCalledWith('https://example.com/guac');

    openURLSpy.mockRestore();
  });
});