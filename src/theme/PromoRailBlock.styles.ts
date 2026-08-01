import { StyleSheet } from 'react-native';
import { tokens } from '../theme/tokens';
import { sharedStyles } from '../theme/sharedStyles';

const SIDE_PADDING = tokens.layout.horizontalPadding;
const CARD_GAP = 16;
const CARD_WIDTH = tokens.layout.screenWidth * 0.75; // 75% del ancho de pantalla para vista horizontal tipo carrusel/rail

export const styles = StyleSheet.create({
  container: {
    ...sharedStyles.cmsBlockContainer,
  },
  sectionTitle: {
    ...tokens.typography.headingBlock,
    color: tokens.colors.text.primary,
    paddingHorizontal: SIDE_PADDING,
    marginBottom: 14,
  },
  listContentContainer: {
    paddingHorizontal: SIDE_PADDING,
    gap: CARD_GAP,
  },
  cardContainer: {
    width: CARD_WIDTH,
    backgroundColor: tokens.colors.background.card,
    borderRadius: tokens.radii.lg,
    borderWidth: 1,
    borderColor: tokens.colors.border.light,
    overflow: 'hidden',
    ...tokens.shadows.cardSubtle,
  },
  imageWrapper: {
    width: '100%',
    height: CARD_WIDTH * 0.5, // Ratio dinámico 2:1 basado en el ancho de la tarjeta
    ...sharedStyles.imagePlaceholder,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: tokens.colors.brand.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: tokens.radii.xs,
  },
  badgeText: {
    color: tokens.colors.text.light,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardBody: {
    padding: 16,
    flex: 1,
    justifyContent: 'space-between',
  },
  cardTitle: {
    ...tokens.typography.headingCard,
    color: tokens.colors.text.primary,
    marginBottom: 6,
  },
  cardDescription: {
    ...tokens.typography.bodySmall,
    color: tokens.colors.text.secondary,
    marginBottom: 16,
  },
  ctaButton: {
    backgroundColor: tokens.colors.text.primary,
    paddingVertical: 10,
    borderRadius: tokens.radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaButtonText: {
    color: tokens.colors.text.light,
    fontSize: 14,
    fontWeight: '600',
  },
});