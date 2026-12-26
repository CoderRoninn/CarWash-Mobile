import { StyleSheet } from 'react-native';
import { BORDER_RADII, BORDER_WIDTHS, COLORS, CONTROL_HEIGHTS, ICON_SIZES, SPACING } from '../../../const/theme';
import { isTablet } from '../../../utils/responsive';

const NOTIFICATION_DOT_SIZE = 8;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: isTablet ? CONTROL_HEIGHTS.large : CONTROL_HEIGHTS.small,
    gap: isTablet ? SPACING.medium : SPACING.small,
  },
  brand: {
    flex: 1,
  },
  action: {
    width: isTablet ? CONTROL_HEIGHTS.medium : CONTROL_HEIGHTS.extraSmall,
    height: isTablet ? CONTROL_HEIGHTS.medium : CONTROL_HEIGHTS.extraSmall,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: isTablet ? BORDER_RADII.extraLarge : BORDER_RADII.large,
    borderWidth: BORDER_WIDTHS.thin,
    borderColor: COLORS.border,
    backgroundColor: COLORS.inputBackground,
  },
  icon: {
    fontSize: isTablet ? ICON_SIZES.medium : ICON_SIZES.small,
    color: COLORS.text,
  },
  indicator: {
    position: 'absolute',
    top: SPACING.small,
    right: SPACING.small,
    width: NOTIFICATION_DOT_SIZE,
    height: NOTIFICATION_DOT_SIZE,
    borderRadius: NOTIFICATION_DOT_SIZE / 2,
    backgroundColor: COLORS.accent,
  },
});

export default styles;
