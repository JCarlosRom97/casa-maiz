import React from 'react';
import { styles } from '../../theme/Blocks/ImageBlock.styles';
import {
  View,
  Text,
  Image,
} from 'react-native';
import { ImageBlockInterface } from '../../types/image';

interface ImageBlockProps {
  blockData: ImageBlockInterface;
}

/**
 * CMS block rendering a single dynamic image with structural aspect-ratio calculations,
 * full-bleed or padded container variants, and accessible caption support.
 */
export const ImageBlock: React.FC<ImageBlockProps> = ({ blockData }) => {
  if (!blockData || !blockData.mobileImage) return null;

  const { mobileImage, fullBleed, caption } = blockData;

  // Responsive asset resolution hierarchy prioritizing lightweight mobile assets
  const imageUrl =
    mobileImage.sizes?.small?.url ||
    mobileImage.sizes?.medium?.url ||
    mobileImage.url;

  // Computes explicit aspect ratio to prevent cumulative layout shift (CLS) during image load
  const aspectRatio =
    mobileImage.width && mobileImage.height
      ? mobileImage.width / mobileImage.height
      : 16 / 9;

  return (
    <View
      style={[
        styles.container,
        fullBleed ? styles.fullBleedContainer : styles.paddedContainer,
      ]}
    >
      <View
        style={[
          styles.imageWrapper,
          { aspectRatio },
          !fullBleed && styles.roundedImage,
        ]}
      >
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={mobileImage.alt || 'Mobile Image'}
        />
      </View>

      {!!caption && (
        <Text style={styles.captionText}>{caption}</Text>
      )}
    </View>
  );
};

export default ImageBlock;