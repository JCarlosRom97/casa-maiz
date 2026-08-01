import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const tokens = {

  layout: {
    screenWidth: SCREEN_WIDTH,
    horizontalPadding: 20,
    blockMarginBottom: 16,
  },


  colors: {
    brand: {
      primary: '#C8102E',      // Casa Maíz Red
      primaryLight: '#FFF1F2', // Red tint para badges
    },
    text: {
      primary: '#1A1A1A',
      secondary: '#555555',
      muted: '#666666',
      slate: '#334155',
      light: '#FFFFFF',
    },
    background: {
      card: '#FFFFFF',
      app: '#FAFAFA',
      placeholder: '#F5F5F5',
      badge: '#F8FAFC',
    },
    border: {
      light: '#EFEFEF',
      slate: '#F1F5F9',
      subtle: '#E5E7EB',
    },
    status: {
      success: '#10B981',
    },
  },


  typography: {
    eyebrow: {
      fontSize: 12,
      fontWeight: '700' as const,
      letterSpacing: 1.1,
      textTransform: 'uppercase' as const,
    },
    headingHero: {
      fontSize: 26,
      fontWeight: '800' as const,
      lineHeight: 34,
    },
    headingBlock: {
      fontSize: 22,
      fontWeight: '800' as const,
      lineHeight: 30,
    },
    headingCard: {
      fontSize: 18,
      fontWeight: '700' as const,
      lineHeight: 24,
    },
    bodyMedium: {
      fontSize: 15,
      fontWeight: '400' as const,
      lineHeight: 22,
    },
    bodySmall: {
      fontSize: 14,
      fontWeight: '400' as const,
      lineHeight: 20,
    },
    caption: {
      fontSize: 13,
      fontWeight: '400' as const,
      lineHeight: 18,
    },
  },

  radii: {
    xs: 4,
    sm: 6,
    md: 8,
    lg: 12,
    xl: 16,
  },

  shadows: {
    cardSubtle: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 6,
      elevation: 2,
    },
    cardElevated: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 10,
      elevation: 4,
    },
  },
} as const;