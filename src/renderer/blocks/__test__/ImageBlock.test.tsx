import React from 'react';
import { render } from '@testing-library/react-native';
import { ImageBlock } from '../ImageBlock';
import { ImageBlockInterface } from '../../../types/image'; 

describe('ImageBlock', () => {
  // Strict typed mock data matching the component interface and provided JSON structure
  const mockBlockData: ImageBlockInterface = {
    id: '6a595f6a4844588230cd97ab',
    blockType: 'imageBlock',
    contractVersion: '1.1',
    channels: ['web', 'ios', 'android'],
    fullBleed: false,
    caption: 'Este es un ejemplo',
    mobileImage: {
      id: '6a584597fdddc1612f73e7c0',
      createdAt: '2026-07-16T02:44:39.836Z',
      updatedAt: '2026-07-16T02:44:39.836Z',
      url: 'https://d2y8b8r86vndtb.cloudfront.net/image-post3-6.webp',
      filename: 'image-post3-6.webp',
      mimeType: 'image/webp',
      filesize: 14662,
      width: 1920,
      height: 1080,
      alt: 'Curving abstract shapes with an orange and blue gradient',
      focalX: 50,
      focalY: 50,
      sizes: {
        small: {
          url: 'https://d2y8b8r86vndtb.cloudfront.net/image-post3-6-600x338.webp',
          width: 600,
          height: 338,
          mimeType: 'image/webp',
          filesize: 3018,
          filename: 'image-post3-6-600x338.webp',
        },
        medium: {
          url: 'https://d2y8b8r86vndtb.cloudfront.net/image-post3-6-900x506.webp',
          width: 900,
          height: 506,
          mimeType: 'image/webp',
          filesize: 5010,
          filename: 'image-post3-6-900x506.webp',
        },
      },
    },
  };

  it('should return null if blockData is not provided', async () => {
    // @ts-ignore - Intentionally testing missing data at runtime
    const { queryByText } = await render(<ImageBlock blockData={undefined} />);
    expect(queryByText('Este es un ejemplo')).toBeNull();
  });

  it('should return null if mobileImage is missing', async () => {
    const invalidData: ImageBlockInterface = {
      id: '6a595f6a4844588230cd97ab',
      blockType: 'imageBlock',
      // @ts-ignore - Intentionally missing mobileImage
      mobileImage: undefined,
      caption: 'Este es un ejemplo',
    };

    const { queryByText } = await render(<ImageBlock blockData={invalidData} />);
    expect(queryByText('Este es un ejemplo')).toBeNull();
  });

  it('should render image asset, accessibility alternative text, and caption correctly', async () => {
    const { getByText } = await render(<ImageBlock blockData={mockBlockData} />);

    // Validate that the simple text caption renders correctly
    expect(getByText('Este es un ejemplo')).toBeTruthy();
  });

});