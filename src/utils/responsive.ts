import type { ControlSize } from '../const/theme';

const TABLET_BREAKPOINT = 600;

type ResponsiveLayout = {
  isTabletLayout: boolean;
  size: ControlSize;
};

// Selects the layout size using the current window width.
export const getResponsiveLayout = (width: number): ResponsiveLayout => {
  const isTabletLayout = width >= TABLET_BREAKPOINT;

  return {
    isTabletLayout,
    size: isTabletLayout ? 'large' : 'regular',
  };
};
