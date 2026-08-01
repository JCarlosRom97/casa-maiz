import { StyleSheet } from 'react-native';
import { tokens } from '../theme/tokens';
import { sharedStyles } from '../theme/sharedStyles';

const SLIDE_WIDTH = tokens.layout.screenWidth;

export const styles = StyleSheet.create({
  container: {
    ...sharedStyles.cmsBlockContainer,
  },
  blockTitle: {
    ...tokens.typography.headingBlock,
    color: tokens.colors.text.primary,
    paddingHorizontal: tokens.layout.horizontalPadding,
    marginBottom: 16,
  },
  slideContainer: {
    width: SLIDE_WIDTH,
    paddingHorizontal: tokens.layout.horizontalPadding,
  },
  imageWrapper: {
    width: '100%',
    height: (SLIDE_WIDTH - tokens.layout.horizontalPadding * 2) * 0.5625, // Proporción 16:9 exacta
    borderRadius: tokens.radii.lg,
    ...sharedStyles.imagePlaceholder,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  slideContent: {
    marginTop: 12,
  },
  slideTitle: {
    ...tokens.typography.headingCard,
    color: tokens.colors.text.primary,
  },
  slideDescription: {
    ...tokens.typography.bodySmall,
    color: tokens.colors.text.secondary,
    marginTop: 4,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    gap: 6,
  },
  dot: {
    height: 8,
    borderRadius: tokens.radii.xs,
  },
  activeDot: {
    width: 20,
    backgroundColor: tokens.colors.brand.primary,
  },
  inactiveDot: {
    width: 8,
    backgroundColor: '#E0E0E0',
  },
});