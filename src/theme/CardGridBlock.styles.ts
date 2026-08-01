import { StyleSheet } from 'react-native';
import { tokens } from '../theme/tokens';
import { sharedStyles } from '../theme/sharedStyles';

const CARD_WIDTH = tokens.layout.screenWidth - tokens.layout.horizontalPadding * 2;

export const styles = StyleSheet.create({
  container: {
    ...sharedStyles.cmsBlockContainer,
    paddingHorizontal: tokens.layout.horizontalPadding,
  },
  headerContainer: {
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  eyebrow: {
    ...tokens.typography.eyebrow,
    color: tokens.colors.brand.primary,
    marginBottom: 4,
  },
  title: {
    ...tokens.typography.headingHero,
    color: tokens.colors.text.primary,
  },
  cardsWrapper: {
    flexDirection: 'column',
    gap: 16,
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: tokens.colors.background.card,
    borderRadius: tokens.radii.lg,
    borderWidth: 1,
    borderColor: tokens.colors.border.light,
    overflow: 'hidden',
    ...tokens.shadows.cardSubtle,
  },
  cardImageWrapper: {
    width: '100%',
    height: CARD_WIDTH * 0.5,
    ...sharedStyles.imagePlaceholder,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardBody: {
    padding: 16,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 8,
  },
  cardTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: tokens.colors.text.primary,
    lineHeight: 22,
  },
  priceBadge: {
    backgroundColor: tokens.colors.brand.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: tokens.radii.sm,
  },
  priceText: {
    fontSize: 13,
    fontWeight: '700',
    color: tokens.colors.brand.primary,
  },
  cardDescription: {
    ...tokens.typography.bodySmall,
    color: tokens.colors.text.secondary,
  },
  cardButton: {
    marginTop: 14,
    paddingVertical: 10,
    borderRadius: tokens.radii.sm,
    borderWidth: 1,
    borderColor: tokens.colors.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: tokens.colors.brand.primary,
  },
});