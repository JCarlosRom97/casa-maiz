import React from 'react';
import { styles } from '../../theme/Blocks/PromoRailBlock.styles';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Linking,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { resolveDestination } from '../../navigation/DestinationResolver';
import { PromoRailBlockProps, CMSCta, PromoItem } from '../../types/promoRail';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_GAP = 12;

/**
 * Calculated width to ensure the subsequent card "peeks" on screen, 
 * visually signaling horizontal scrollability to the user.
 */
const CARD_WIDTH = SCREEN_WIDTH * 0.82;

/**
 * CMS block rendering a horizontal promo rail with custom snap intervals,
 * dynamic media resolution, badge overlays, and deep-link/navigation routing.
 */
export const PromoRailBlock: React.FC<PromoRailBlockProps> = ({
  blockData,
}) => {
  const navigation = useNavigation<any>();

  if (!blockData || !blockData.promotions || blockData.promotions.length === 0) {
    return null;
  }

  const { title, promotions } = blockData;

  /**
   * Resolves CTA actions and routes execution to internal screens or external web targets.
   */
  const handleCtaPress = (cta?: CMSCta) => {
    if (!cta) return;

    const targetPath = cta.destination?.path || cta.href;
    const resolved = resolveDestination(targetPath);

    if (resolved.type === 'internal' && resolved.routeName) {
      navigation.navigate(resolved.routeName, resolved.params);
    } else if (resolved.type === 'external' && resolved.url) {
      Linking.openURL(resolved.url).catch((err) =>
        console.error('Failed to open external link:', err)
      );
    }
  };

  /**
   * Renders individual promotion cards with responsive image resolution hierarchy.
   */
  const renderPromoCard = ({ item }: { item: PromoItem }) => {
    // Prefer mobile-optimized image, fallback to desktop asset, then downscale sizes
    const targetImage = item.mobileImage || item.desktopImage;
    const imageUrl =
      targetImage?.sizes?.medium?.url ||
      targetImage?.sizes?.small?.url ||
      targetImage?.url;

    const accessibleCardLabel = `${item.eyebrow ? `${item.eyebrow}. ` : ''}${item.title}`;

    return (
      <View
        style={styles.cardContainer}
        accessible={true}
        accessibilityLabel={accessibleCardLabel}
      >
        {!!imageUrl && (
          <View style={styles.imageWrapper}>
            <Image
              source={{ uri: imageUrl }}
              style={styles.image}
              resizeMode="cover"
              accessible={!!targetImage?.alt}
              accessibilityLabel={targetImage?.alt || ''}
              importantForAccessibility={
                targetImage?.alt ? 'yes' : 'no-hide-descendants'
              }
            />
            {!!item.eyebrow && (
              <View
                style={styles.badge}
                accessible={false}
                importantForAccessibility="no-hide-descendants"
              >
                <Text style={styles.badgeText}>{item.eyebrow}</Text>
              </View>
            )}
          </View>
        )}

        <View style={styles.cardBody}>
          <Text
            style={styles.cardTitle}
            numberOfLines={2}
            accessibilityRole="header"
            aria-level={3}
          >
            {item.title}
          </Text>

          {!!item.description && (
            <Text style={styles.cardDescription} numberOfLines={3}>
              {item.description}
            </Text>
          )}

          {!!item.cta && (
            <TouchableOpacity
              style={styles.ctaButton}
              activeOpacity={0.8}
              onPress={() => handleCtaPress(item.cta)}
              accessibilityRole="button"
              accessibilityLabel={`${item.cta.label}, para ${item.title}`}
              accessibilityHint="Navega hacia el destino correspondiente"
            >
              <Text style={styles.ctaButtonText}>{item.cta.label}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {!!title && (
        <Text
          style={styles.sectionTitle}
          accessibilityRole="header"
          aria-level={2}
        >
          {title}
        </Text>
      )}

      <FlatList
        data={promotions}
        keyExtractor={(item) => item.id}
        renderItem={renderPromoCard}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContentContainer}
        snapToInterval={CARD_WIDTH + CARD_GAP}
        decelerationRate="fast"
        snapToAlignment="start"
        accessibilityRole="list"
        accessibilityLabel={`Carrusel de promociones${
          title ? ` para ${title}` : ''
        }`}
      />
    </View>
  );
};