import React, { useState } from 'react';
import { styles } from '../../theme/Blocks/CarouselBlock.styles';
import {
  View,
  Text,
  Image,
  FlatList,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { CarouselBlockProps, CarouselSlideItem } from '../../types/carousel';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SLIDE_WIDTH = SCREEN_WIDTH;

/**
 * CMS block rendering a full-width horizontal carousel with pagination indicators,
 * snap-to-page behavior, and accessibility semantics for screen readers.
 */
export const CarouselBlock: React.FC<CarouselBlockProps> = ({ blockData }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  if (!blockData || !blockData.slides || blockData.slides.length === 0) {
    return null;
  }

  const { title, slides } = blockData;

  /**
   * Tracks horizontal scroll position to compute current active slide index for pagination dots.
   */
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / SLIDE_WIDTH);
    setActiveIndex(index);
  };

  /**
   * Renders individual slide cards with image fallback hierarchy and accessible descriptors.
   */
  const renderSlide = ({ item, index }: { item: CarouselSlideItem; index: number }) => {
    // Responsive asset resolution hierarchy with original image fallback
    const imageUrl =
      item.image?.sizes?.medium?.url ||
      item.image?.sizes?.small?.url ||
      item.image?.url;

    return (
      <View
        style={styles.slideContainer}
        accessible={true}
        accessibilityLabel={`Diapositiva ${index + 1} de ${slides.length}: ${item.title}`}
      >
        {!!imageUrl && (
          <View style={styles.imageWrapper}>
            <Image
              source={{ uri: imageUrl }}
              style={styles.image}
              resizeMode="cover"
              accessible={!!item.image?.alt}
              accessibilityLabel={item.image?.alt || ''}
              importantForAccessibility={
                item.image?.alt ? 'yes' : 'no-hide-descendants'
              }
            />
          </View>
        )}

        <View style={styles.slideContent}>
          <Text
            style={styles.slideTitle}
            accessibilityRole="header"
            aria-level={3}
          >
            {item.title}
          </Text>

          {!!item.description && (
            <Text style={styles.slideDescription}>
              {item.description}
            </Text>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {!!title && (
        <Text
          style={styles.blockTitle}
          accessibilityRole="header"
          aria-level={2}
        >
          {title}
        </Text>
      )}

      <FlatList
        data={slides}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => renderSlide({ item, index })}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16} // ~60fps scroll event tracking throttle
        decelerationRate="fast"
        snapToInterval={SLIDE_WIDTH}
        snapToAlignment="center"
      />

      {/* Pagination Indicators */}
      {slides.length > 1 && (
        <View
          style={styles.paginationContainer}
          accessible={true}
          accessibilityRole="adjustable"
          accessibilityLabel={`Página ${activeIndex + 1} de ${slides.length}`}
          accessibilityValue={{
            min: 1,
            max: slides.length,
            now: activeIndex + 1,
          }}
        >
          {slides.map((_, index) => (
            <View
              key={index}
              importantForAccessibility="no-hide-descendants"
              style={[
                styles.dot,
                index === activeIndex ? styles.activeDot : styles.inactiveDot,
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
};