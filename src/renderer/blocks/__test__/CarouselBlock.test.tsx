import React from 'react';
import { render } from '@testing-library/react-native';
import { CarouselBlock } from '../CarouselBlock';
import { CarouselBlockProps } from '../../../types/carousel';

describe('CarouselBlock', () => {
  const mockBlockData: CarouselBlockProps['blockData'] = {
    id: 'test-carousel-01',
    blockType: 'carousel',
    title: 'Special Promotions',
    contractVersion: 'v1',
    slides: [
      {
        id: 'slide-1',
        title: 'Pozole Discount',
        description: 'All Thursdays with 20% off.',
        image: {
          sizes: {
            medium: {
              url: 'https://example.com/pozole-medium.jpg',
              width: 0,
              height: 0,
            },
          },
          alt: 'Pozole dish',
          url: '',
        },
      },
      {
        id: 'slide-2',
        title: 'Free Drinks',
        image: {
          url: 'https://example.com/drinks-original.jpg',
        },
      },
    ],
  };

  it('should return null if blockData is not provided', async () => {
    // @ts-ignore - Intentionally testing missing data at runtime
    const { queryByText } = await render(<CarouselBlock blockData={undefined} />);
    expect(queryByText('Special Promotions')).toBeNull();
  });

  it('should return null if slides array is empty or missing', async () => {
    const emptyData: CarouselBlockProps['blockData'] = {
      id: 'test-carousel-02',
      blockType: 'carousel',
      title: 'No Slides',
      slides: [],
    };

    const { queryByText } = await render(<CarouselBlock blockData={emptyData} />);
    expect(queryByText('No Slides')).toBeNull();
  });

  it('should render block title and slides content correctly', async () => {
    const { getByText } = await render(<CarouselBlock blockData={mockBlockData} />);

    // Validate main block title
    expect(getByText('Special Promotions')).toBeTruthy();

    // Validate first slide content
    expect(getByText('Pozole Discount')).toBeTruthy();
    expect(getByText('All Thursdays with 20% off.')).toBeTruthy();

    // Validate second slide (with minimal data / omitted description)
    expect(getByText('Free Drinks')).toBeTruthy();
  });

  
});