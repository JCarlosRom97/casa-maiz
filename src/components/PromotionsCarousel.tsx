import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useBootstrap } from '../providers/BoostrapProvider';
import { styles } from '../theme/Promotions';
import { Promotion } from '../types/promotions';


// 1. Individual component for a Promotion Card
const PromotionCard = ({ promotion }: { promotion: Promotion }) => {
  // Use mobileImage for React Native, fallback to desktopImage if missing
  const imageSource = promotion.mobileImage?.sizes?.medium?.url 
    || promotion.mobileImage?.url 
    || promotion.desktopImage?.sizes?.medium?.url;

  const handlePressCTA = () => {
    const destinationPath = promotion.cta?.destination?.path;
    // Replace with your actual navigation logic
    console.log(`Navigate to promo destination: ${destinationPath}`);
  };

  return (
    <View style={styles.card}>
      {/* Promotion Image */}
      {imageSource && (
        <Image 
          source={{ uri: imageSource }} 
          style={styles.image} 
          resizeMode="cover"
        />
      )}
      
      <View style={styles.content}>
        {/* Eyebrow text (e.g., "Solo por temporada") */}
        {promotion.eyebrow && (
          <Text style={styles.eyebrow}>{promotion.eyebrow.toUpperCase()}</Text>
        )}
        
        {/* Main Title */}
        <Text style={styles.title}>{promotion.title}</Text>
        
        {/* Description */}
        <Text style={styles.description} numberOfLines={2}>
          {promotion.description}
        </Text>
        
        {/* Call to Action Button */}
        {promotion.cta && (
          <TouchableOpacity 
            style={styles.ctaButton} 
            onPress={handlePressCTA}
            activeOpacity={0.8}
          >
            <Text style={styles.ctaText}>{promotion.cta.label}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

// 2. Main Carousel Component
export const PromotionsCarousel = () => {
  // Consume the context directly here! No props needed.
  const { bootstrapData } = useBootstrap();
  const promotions = bootstrapData?.promotions || [];

  // Filter promotions if you only want to show specific placements (e.g., "home")
  const visiblePromotions = promotions.filter((p: Promotion) => p.placement === 'home');

  if (!visiblePromotions || visiblePromotions.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Promociones para ti</Text>
      
      {/* Horizontal Scroll for multiple promotions */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Sort by priority before rendering (higher priority first) */}
        {visiblePromotions
          .sort((a: Promotion, b: Promotion) => (b.priority || 0) - (a.priority || 0))
          .map((promo: Promotion) => (
            <PromotionCard key={promo.id} promotion={promo} />
          ))}
      </ScrollView>
    </View>
  );
};

