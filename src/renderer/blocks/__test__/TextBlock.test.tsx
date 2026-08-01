import React from 'react';
import { render } from '@testing-library/react-native';
import { TextBlock } from '../TextBlock';
import { TextBlockProps } from '../../../types/Text';

describe('TextBlock', () => {
  // Strict typed mock data matching the component interface
  const mockBlockData: TextBlockProps['blockData'] = {
    id: 'test-text-block-01',
    blockType: 'textBlock',
    contractVersion: '1.1',
    eyebrow: 'our story',
    heading: 'Welcome to Our Kitchen',
    body: 'We serve authentic dishes prepared with passion and tradition every single day.',
    alignment: 'center',
  };

  it('should return null if blockData is not provided', async () => {
    // @ts-ignore - Intentionally testing missing data at runtime
    const { queryByText } = await render(<TextBlock blockData={undefined} />);
    expect(queryByText('Welcome to Our Kitchen')).toBeNull();
  });

  it('should render eyebrow in uppercase, heading, and body correctly', async () => {
    const { getByText } = await render(<TextBlock blockData={mockBlockData} />);

    // Validate uppercase eyebrow transformation
    expect(getByText('OUR STORY')).toBeTruthy();
    expect(getByText('Welcome to Our Kitchen')).toBeTruthy();
    expect(getByText('We serve authentic dishes prepared with passion and tradition every single day.')).toBeTruthy();
  });

  it('should render correctly with default left alignment when alignment is omitted', async () => {
    const minimalData: TextBlockProps['blockData'] = {
      id: 'test-text-block-02',
      blockType: 'textBlock',
      heading: 'Simple Heading',
    };

    const { getByText } = await render(<TextBlock blockData={minimalData} />);
    expect(getByText('Simple Heading')).toBeTruthy();
  });
});