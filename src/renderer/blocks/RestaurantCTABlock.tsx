import React from 'react';
import { styles } from '../../theme/Blocks/RestaurantCTABlock.styles';
import {
  View,
  Text,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { resolveDestination } from '../../navigation/DestinationResolver';
import { RestaurantCTABlockProps } from '../../types/restaurantCTA';

/**
 * CMS block rendering a call-to-action banner with dynamic theme tones (tomato, dark, light),
 * flexible layout typography, and unified destination routing.
 */
export const RestaurantCTABlock: React.FC<RestaurantCTABlockProps> = ({
  blockData,
}) => {
  const navigation = useNavigation<any>();

  if (!blockData) return null;

  const { headline, description, label, destination, href, tone } = blockData;

  /**
   * Resolves CTA actions and routes execution to internal screens or external web targets.
   */
  const handlePress = () => {
    const targetPath = destination?.path || href;
    const resolved = resolveDestination(targetPath);

    if (resolved.type === 'internal' && resolved.routeName) {
      console.log(resolved.routeName);
      
      navigation.navigate(resolved.routeName, resolved.params);
    } else if (resolved.type === 'external' && resolved.url) {
      Linking.openURL(resolved.url).catch((err) =>
        console.error('Failed to open external link:', err)
      );
    }
  };

  /**
   * Resolves background, text, and button color palettes dynamically based on the CMS tone prop.
   */
  const getToneStyles = () => {
    switch (tone) {
      case 'tomato':
        return {
          containerStyle: { backgroundColor: '#C8102E' },
          headlineStyle: { color: '#FFFFFF' },
          descriptionStyle: { color: 'rgba(255, 255, 255, 0.85)' },
          buttonStyle: { backgroundColor: '#FFFFFF' },
          buttonTextStyle: { color: '#C8102E' },
        };
      case 'dark':
        return {
          containerStyle: { backgroundColor: '#1A1A1A' },
          headlineStyle: { color: '#FFFFFF' },
          descriptionStyle: { color: 'rgba(255, 255, 255, 0.75)' },
          buttonStyle: { backgroundColor: '#C8102E' },
          buttonTextStyle: { color: '#FFFFFF' },
        };
      case 'light':
      default:
        return {
          containerStyle: { backgroundColor: '#F9F9F9' },
          headlineStyle: { color: '#1A1A1A' },
          descriptionStyle: { color: '#555555' },
          buttonStyle: { backgroundColor: '#C8102E' },
          buttonTextStyle: { color: '#FFFFFF' },
        };
    }
  };

  const toneStyles = getToneStyles();

  return (
    <View style={styles.outerContainer}>
      <View
        style={[styles.cardContainer, toneStyles.containerStyle]}
        accessible={true}
        accessibilityLabel={`${headline}${description ? `. ${description}` : ''}`}
      >
        <Text
          style={[styles.headline, toneStyles.headlineStyle]}
          accessibilityRole="header"
          aria-level={2}
        >
          {headline}
        </Text>

        {!!description && (
          <Text style={[styles.description, toneStyles.descriptionStyle]}>
            {description}
          </Text>
        )}

        {!!label && (
          <TouchableOpacity
            style={[styles.button, toneStyles.buttonStyle]}
            activeOpacity={0.85}
            onPress={handlePress}
            accessibilityRole="button"
            accessibilityLabel={`${label}, para ${headline}`}
            accessibilityHint="Navega hacia el destino correspondiente"
          >
            <Text style={[styles.buttonText, toneStyles.buttonTextStyle]}>
              {label}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};