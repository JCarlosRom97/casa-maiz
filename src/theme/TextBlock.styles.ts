import { StyleSheet } from 'react-native';
import { tokens } from '../theme/tokens';

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: tokens.layout.horizontalPadding,
    paddingVertical: 24,
    backgroundColor: tokens.colors.background.card,
  },
  eyebrow: {
    ...tokens.typography.eyebrow,
    color: tokens.colors.brand.primary,
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  heading: {
    ...tokens.typography.headingHero,
    fontSize: 24,
    color: tokens.colors.text.primary,
    marginBottom: 12,
  },
  body: {
    ...tokens.typography.bodyMedium,
    color: '#4A4A4A',
  },
});