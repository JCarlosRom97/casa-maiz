import React from 'react';
import { styles } from '../../theme/Blocks/TextBlock.styles';
import { View, Text } from 'react-native';
import { TextBlockProps } from '../../types/Text';

/**
 * CMS block rendering rich or plain typography structures (eyebrow, heading, body)
 * with dynamic text alignment derived directly from CMS content payloads.
 */
export const TextBlock: React.FC<TextBlockProps> = ({ blockData }) => {
  if (!blockData) return null;

  const { eyebrow, heading, body, alignment = 'left' } = blockData;

  // Dynamic text alignment (e.g., 'left', 'center', 'right') applied across children
  const textAlign = alignment;

  return (
    <View style={styles.container}>
      {!!eyebrow && (
        <Text
          style={[styles.eyebrow, { textAlign }]}
          accessibilityRole="text"
        >
          {eyebrow.toUpperCase()}
        </Text>
      )}

      {!!heading && (
        <Text
          style={[styles.heading, { textAlign }]}
          accessibilityRole="header"
          aria-level={2}
        >
          {heading}
        </Text>
      )}

      {!!body && (
        <Text style={[styles.body, { textAlign }]}>
          {body}
        </Text>
      )}
    </View>
  );
};