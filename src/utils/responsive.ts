import { SIZES, TYPOGRAPHY, type LayoutSize } from '../const/theme';

const TABLET_BREAKPOINT = 600;

type ResponsiveLayout = {
  isTabletLayout: boolean;
  size: LayoutSize;
};

// Selects the layout size using the current window width.
export const getResponsiveLayout = (width: number): ResponsiveLayout => {
  const isTabletLayout = width >= TABLET_BREAKPOINT;

  return {
    isTabletLayout,
    size: isTabletLayout ? 'large' : 'regular',
  };
};

// Selects shared theme values for the current layout size.
export const getLayoutTheme = (size: LayoutSize) => ({
  isLarge: size === 'large',
  control: SIZES.control[size],
  typography: TYPOGRAPHY[size],
  icons: {
    arrow: SIZES.icon.arrow[size],
    social: SIZES.icon.social[size],
    arrowBackground: SIZES.icon.arrowBackground[size],
  },
});
