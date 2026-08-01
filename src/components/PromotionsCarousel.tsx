import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Dimensions } from 'react-native';
import { useBootstrap } from '../providers/BoostrapProvider';

// Screen width to calculate card sizes dynamically
const { width } = Dimensions.get('window');

// 1. Individual component for a Promotion Card
const PromotionCard = ({ promotion }: { promotion: any }) => {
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
  const visiblePromotions = promotions.filter((p: any) => p.placement === 'home');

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
          .sort((a: any, b: any) => (b.priority || 0) - (a.priority || 0))
          .map((promo: any) => (
            <PromotionCard key={promo.id} promotion={promo} />
          ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    paddingHorizontal: 16,
    color: '#333',
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 16, // Spacing between cards (requires React Native 0.71+)
  },
  card: {
    width: width * 0.75, // Takes 75% of screen width so the next card peaks in
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
    // Drop shadow
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    // Fix gap fallback for iOS if not fully supported in your RN version
    marginRight: 16, 
  },
  image: {
    width: '100%',
    height: 160,
    backgroundColor: '#E5E5E5',
  },
  content: {
    padding: 16,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '600',
    color: '#C8102E', // Brand primary color
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    lineHeight: 20,
  },
  ctaButton: {
    backgroundColor: '#1A1A1A',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  ctaText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  }
});