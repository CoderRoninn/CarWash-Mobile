import { StyleSheet } from 'react-native';
import { BORDER_WIDTHS, COLORS, ICON_SIZES, SPACING, TYPOGRAPHY } from '../../const/theme';
import { isTablet } from '../../utils/responsive';

export const TAB_BAR_HEIGHT = isTablet ? 80 : 64;
export const TAB_BAR_ICON_SIZE = isTablet ? ICON_SIZES.extraLarge : ICON_SIZES.medium;
const TAB_INDICATOR_WIDTH = isTablet ? 56 : 40;
const TAB_INDICATOR_HEIGHT = 4;

const styles = StyleSheet.create({
  scene: {
    backgroundColor: COLORS.background,
  },
  bar: {
    backgroundColor: COLORS.background,
    borderTopWidth: BORDER_WIDTHS.thin,
    borderTopColor: COLORS.border,
    elevation: 0,
  },
  label: {
    ...TYPOGRAPHY.caption,
  },
  button: {
    alignItems: 'center',
    paddingTop: SPACING.extraSmall,
  },
  buttonContent: {
    flex: 1,
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.extraSmall,
  },
  indicator: {
    alignSelf: 'center',
    width: TAB_INDICATOR_WIDTH,
    height: TAB_INDICATOR_HEIGHT,
    borderRadius: TAB_INDICATOR_HEIGHT / 2,
    backgroundColor: COLORS.accent,
  },
  inactiveIndicator: {
    backgroundColor: 'transparent',
  },
});

export default styles;
