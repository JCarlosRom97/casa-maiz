import { StyleSheet } from 'react-native';
import { tokens } from '../theme/tokens';

export const styles = StyleSheet.create({
  outerContainer: {
    width: tokens.layout.screenWidth,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: tokens.layout.blockMarginBottom,
  },
  cardContainer: {
    borderRadius: tokens.radii.xl,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    ...tokens.shadows.cardElevated,
  },
  headline: {
    ...tokens.typography.headingHero,
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    ...tokens.typography.bodyMedium,
    textAlign: 'center',
    marginBottom: 20,
    maxWidth: '90%',
  },
  button: {
    width: '100%',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: tokens.radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '700',
  },
});