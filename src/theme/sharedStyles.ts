import { StyleSheet } from 'react-native';
import { tokens } from './tokens';

export const sharedStyles = StyleSheet.create({

  cmsBlockContainer: {
    width: tokens.layout.screenWidth,
    backgroundColor: tokens.colors.background.card,
    paddingVertical: 20,
    marginBottom: tokens.layout.blockMarginBottom,
  },
  
  paddedContainer: {
    paddingHorizontal: tokens.layout.horizontalPadding,
  },

  imagePlaceholder: {
    backgroundColor: tokens.colors.background.placeholder,
    overflow: 'hidden',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  listContainer: {
    paddingVertical: 12,
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});