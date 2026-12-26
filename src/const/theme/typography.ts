import { Dimensions } from 'react-native';

const isTablet = Dimensions.get('window').width >= 600;

// Shared text roles with device-appropriate sizes.
export const TYPOGRAPHY = {
  display: {
    fontSize: isTablet ? 44 : 36,
    lineHeight: isTablet ? 52 : 44,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  heading: {
    fontSize: isTablet ? 28 : 24,
    lineHeight: isTablet ? 32 : 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  title: {
    fontSize: isTablet ? 24 : 20,
    lineHeight: isTablet ? 28 : 24,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  body: {
    fontSize: isTablet ? 20 : 16,
    lineHeight: isTablet ? 24 : 20,
    fontWeight: '400',
  },
  bodySmall: {
    fontSize: isTablet ? 16 : 12,
    lineHeight: isTablet ? 20 : 16,
    fontWeight: '400',
  },
  label: {
    fontSize: isTablet ? 20 : 16,
    lineHeight: isTablet ? 24 : 20,
    fontWeight: '700',
  },
  caption: {
    fontSize: isTablet ? 16 : 12,
    lineHeight: isTablet ? 20 : 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
} as const;
