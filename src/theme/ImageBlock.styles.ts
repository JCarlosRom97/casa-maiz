import { StyleSheet } from 'react-native';
import { tokens } from '../theme/tokens';
import { sharedStyles } from '../theme/sharedStyles';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: tokens.colors.background.card,
    paddingVertical: 16,
    marginBottom: tokens.layout.blockMarginBottom,
    width: tokens.layout.screenWidth,
  },
  paddedContainer: {
    paddingHorizontal: tokens.layout.horizontalPadding,
  },
  fullBleedContainer: {
    paddingHorizontal: 0,
  },
  imageWrapper: {
    width: '100%',
    ...sharedStyles.imagePlaceholder,
  },
  roundedImage: {
    borderRadius: tokens.radii.lg,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  captionText: {
    ...tokens.typography.caption,
    color: tokens.colors.text.muted,
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: tokens.layout.horizontalPadding,
  },
  captionLink: {
    color: tokens.colors.brand.primary,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});