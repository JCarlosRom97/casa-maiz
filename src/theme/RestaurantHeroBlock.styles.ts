import { StyleSheet } from 'react-native';
import { tokens } from '../theme/tokens';
import { sharedStyles } from '../theme/sharedStyles';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: tokens.colors.background.card,
    marginBottom: tokens.layout.blockMarginBottom,
  },
  imageWrapper: {
    width: tokens.layout.screenWidth,
    height: 220,
    ...sharedStyles.imagePlaceholder,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  contentContainer: {
    padding: tokens.layout.horizontalPadding,
  },
  eyebrow: {
    ...tokens.typography.eyebrow,
    color: tokens.colors.brand.primary,
    marginBottom: 6,
  },
  headline: {
    ...tokens.typography.headingHero,
    color: tokens.colors.text.primary,
    marginBottom: 10,
  },
  description: {
    ...tokens.typography.bodyMedium,
    color: tokens.colors.text.secondary,
    marginBottom: 20,
  },
  actionsWrapper: {
    flexDirection: 'column',
    gap: 10,
  },
  button: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: tokens.radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    backgroundColor: tokens.colors.brand.primary,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: tokens.colors.text.primary,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  primaryButtonText: {
    color: tokens.colors.text.light,
  },
  secondaryButtonText: {
    color: tokens.colors.text.primary,
  },
});