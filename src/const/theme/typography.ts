// Shared font size scale for both layouts.
export const FONT_SIZES = {
  extraSmall: 12,
  small: 14,
  medium: 16,
  large: 20,
  extraLarge: 24,
  huge: 28,
  massive: 32,
  giant: 36,
  display: 44,
} as const;

// Larger layouts use the closest font tokens to approximately 20% growth.
const createTypography = (isLarge: boolean) => ({
  brand: {
    fontSize: isLarge ? FONT_SIZES.massive : FONT_SIZES.huge,
    fontWeight: '800',
    letterSpacing: -0.5,
    includeFontPadding: false,
  },
  tagline: {
    fontSize: isLarge ? FONT_SIZES.large : FONT_SIZES.medium,
    includeFontPadding: false,
  },
  headline: {
    fontSize: isLarge ? FONT_SIZES.display : FONT_SIZES.giant,
    fontWeight: '800',
    letterSpacing: -0.5,
    includeFontPadding: false,
  },
  body: {
    fontSize: isLarge ? FONT_SIZES.large : FONT_SIZES.medium,
  },
  label: {
    fontSize: isLarge ? FONT_SIZES.medium : FONT_SIZES.small,
  },
  input: {
    fontSize: isLarge ? FONT_SIZES.large : FONT_SIZES.medium,
    fontWeight: '600',
  },
  button: {
    fontSize: isLarge ? FONT_SIZES.large : FONT_SIZES.medium,
    fontWeight: '600',
  },
} as const);

export const TYPOGRAPHY = {
  regular: createTypography(false),
  large: createTypography(true),
};
