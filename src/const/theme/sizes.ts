// Shared minimum control heights.
export const CONTROL_HEIGHTS = {
  small: 48,
  medium: 52,
  large: 56,
  extraLarge: 64,
} as const;

// Shared corner radii.
export const BORDER_RADII = {
  extraSmall: 4,
  small: 8,
  medium: 12,
  large: 16,
  extraLarge: 20,
  huge: 24,
} as const;

// Shared icon sizes, including an intermediate size for larger layouts.
export const ICON_SIZES = {
  extraSmall: 16,
  small: 20,
  medium: 24,
  large: 28,
  extraLarge: 32,
  huge: 48,
} as const;

// Component sizes use the phone layout as a base and round larger layouts
export const SIZES = {
  contentWidth: '90%',
  logo: {
    regular: 56,
    large: 64,
    aspectRatio: 56 / 42,
  },
  loginCar: { width: '100%', aspectRatio: 800 / 465 },
  border: 1,
  control: {
    regular: { height: CONTROL_HEIGHTS.medium, radius: BORDER_RADII.large },
    large: { height: CONTROL_HEIGHTS.extraLarge, radius: BORDER_RADII.extraLarge },
  },
  // Divider heights between the country code and phone number.
  phoneInput: {
    separatorHeight: {
      regular: 24,
      large: 28,
    },
  },
  icon: {
    arrow: { regular: ICON_SIZES.small, large: ICON_SIZES.medium },
    social: { regular: ICON_SIZES.medium, large: ICON_SIZES.large },
    arrowBackground: { regular: 32, large: 40 },
  },
} as const;

export type LayoutSize = keyof typeof SIZES.control;
