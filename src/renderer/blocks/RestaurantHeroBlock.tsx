import React from 'react';
import { styles } from '../../theme/Blocks/RestaurantHeroBlock.styles';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { resolveDestination } from '../../navigation/DestinationResolver';
import { RestaurantHeroBlockProps } from '../../types/restaurantHero';
import { CMSActionItem } from '../../types/cms';

/**
 * CMS hero block serving as the primary visual anchor for screens.
 * Supports background/banner media resolution, level-1 screen headers,
 * and dual CTA action buttons (primary/secondary styling).
 */
export const RestaurantHeroBlock: React.FC<RestaurantHeroBlockProps> = ({
  blockData,
}) => {
  const navigation = useNavigation<any>();

  if (!blockData) return null;

  const { eyebrow, headline, description, image, actions } = blockData;

  // Responsive asset resolution hierarchy prioritizing medium mobile assets
  const imageUrl =
    image?.sizes?.medium?.url ||
    image?.sizes?.small?.url ||
    image?.url;

  /**
   * Resolves CTA actions and routes execution to internal screens or external web targets.
   */
  const handleActionPress = (action: CMSActionItem) => {
    const targetPath = action.destination?.path || action.href;
    const resolved = resolveDestination(targetPath);

    if (resolved.type === 'internal' && resolved.routeName) {
      navigation.navigate(resolved.routeName, resolved.params);
    } else if (resolved.type === 'external' && resolved.url) {
      Linking.openURL(resolved.url).catch((err) =>
        console.error('Failed to open external link:', err)
      );
    }
  };

  return (
    <View style={styles.container}>
      {!!imageUrl && (
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: imageUrl }}
            style={styles.image}
            resizeMode="cover"
            accessible={!!image?.alt}
            accessibilityLabel={image?.alt || ''}
            importantForAccessibility={
              image?.alt ? 'yes' : 'no-hide-descendants'
            }
          />
        </View>
      )}

      <View style={styles.contentContainer}>
        {!!eyebrow && (
          <Text
            style={styles.eyebrow}
            accessibilityRole="text"
            importantForAccessibility="yes"
          >
            {eyebrow.toUpperCase()}
          </Text>
        )}

        {!!headline && (
          <Text
            style={styles.headline}
            accessibilityRole="header"
            aria-level={1} // Dominant screen heading level for screen readers
          >
            {headline}
          </Text>
        )}

        {!!description && (
          <Text style={styles.description}>{description}</Text>
        )}

        {!!actions && actions.length > 0 && (
          <View
            style={styles.actionsWrapper}
            accessibilityLabel="Acciones principales"
          >
            {actions.map((action, index) => {
              // First action defaults to primary visual hierarchy
              const isPrimary = index === 0;

              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.button,
                    isPrimary ? styles.primaryButton : styles.secondaryButton,
                  ]}
                  activeOpacity={0.8}
                  onPress={() => handleActionPress(action)}
                  accessibilityRole="button"
                  accessibilityLabel={
                    headline
                      ? `${action.label}, para ${headline}`
                      : action.label
                  }
                  accessibilityHint="Navega hacia el destino correspondiente"
                >
                  <Text
                    style={[
                      styles.buttonText,
                      isPrimary
                        ? styles.primaryButtonText
                        : styles.secondaryButtonText,
                    ]}
                  >
                    {action.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </View>
    </View>
  );
};