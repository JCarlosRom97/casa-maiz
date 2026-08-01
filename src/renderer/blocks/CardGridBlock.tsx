import React from 'react';
import { styles } from '../../theme/Blocks/CardGridBlock.styles';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { resolveDestination } from '../../navigation/DestinationResolver';
import { CardGridBlockProps } from '../../types/cardGrid';
import { CMSActionItem } from '../../types/cms';

/**
 * CMS block rendering a grid of feature or product cards with image fallbacks,
 * accessible screen-reader hierarchies, and unified dynamic navigation routing.
 */
export const CardGridBlock: React.FC<CardGridBlockProps> = ({ blockData }) => {
  const navigation = useNavigation<any>();

  if (!blockData) return null;

  const { eyebrow, title, cards } = blockData;

  /**
   * Routes user interaction based on destination resolution (internal screen transition vs external URI).
   */
  const handleActionPress = (action?: CMSActionItem) => {
    if (!action) return;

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
      {(!!eyebrow || !!title) && (
        <View style={styles.headerContainer}>
          {!!eyebrow && (
            <Text style={styles.eyebrow} accessibilityRole="text">
              {eyebrow.toUpperCase()}
            </Text>
          )}
          {!!title && (
            <Text style={styles.title} accessibilityRole="header" aria-level={2}>
              {title}
            </Text>
          )}
        </View>
      )}

      <View style={styles.cardsWrapper}>
        {cards?.map((card) => {
          // Responsive asset resolution hierarchy with original image fallback
          const imageUrl =
            card.image?.sizes?.medium?.url ||
            card.image?.sizes?.small?.url ||
            card.image?.url;

          return (
            <View 
              key={card.id} 
              style={styles.card} 
              accessible={true}
              accessibilityLabel={`${card.title}${
                card.price ? `, precio ${card.price}` : ''
              }`}
            >
              {!!imageUrl && (
                <View style={styles.cardImageWrapper}>
                  <Image
                    source={{ uri: imageUrl }}
                    style={styles.cardImage}
                    resizeMode="cover"
                    accessible={!!card.image?.alt}
                    accessibilityLabel={card.image?.alt || ''}
                  />
                </View>
              )}

              <View style={styles.cardBody}>
                <View style={styles.cardHeaderRow}>
                  <Text 
                    style={styles.cardTitle} 
                    numberOfLines={2} 
                    accessibilityRole="header"
                    aria-level={3}
                  >
                    {card.title}
                  </Text>
                  {!!card.price && (
                    <View style={styles.priceBadge}>
                      <Text 
                        style={styles.priceText} 
                        accessibilityLabel={`Precio: ${card.price}`}
                      >
                        {card.price}
                      </Text>
                    </View>
                  )}
                </View>

                {!!card.description && (
                  <Text style={styles.cardDescription} numberOfLines={3}>
                    {card.description}
                  </Text>
                )}

                {!!card.action && (
                  <TouchableOpacity
                    style={styles.cardButton}
                    activeOpacity={0.8}
                    onPress={() => handleActionPress(card.action)}
                    accessibilityRole="button"
                    accessibilityLabel={`${card.action.label}, para ${card.title}`}
                    accessibilityHint="Navega hacia el destino correspondiente"
                  >
                    <Text style={styles.cardButtonText}>
                      {card.action.label}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};