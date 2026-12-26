import { StyleSheet } from 'react-native';
import { BORDER_RADII, BORDER_WIDTHS, COLORS, CONTROL_HEIGHTS, ICON_SIZES, SPACING, TYPOGRAPHY } from '../../../const/theme';
import { isTablet } from '../../../utils/responsive';

const ARROW_BACKGROUND_SIZE = isTablet ? ICON_SIZES.huge : ICON_SIZES.extraLarge;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: isTablet ? BORDER_RADII.extraLarge : BORDER_RADII.large,
    minHeight: isTablet ? CONTROL_HEIGHTS.extraLarge : CONTROL_HEIGHTS.medium,
    paddingHorizontal: isTablet ? SPACING.huge : SPACING.extraLarge,
    paddingVertical: SPACING.small,
  },
  primary: {
    gap: SPACING.small,
    backgroundColor: COLORS.primary,
  },
  primaryCentered: {
    paddingHorizontal: SPACING.medium,
  },
  outline: {
    borderColor: COLORS.border,
    borderWidth: BORDER_WIDTHS.thin,
    gap: isTablet ? SPACING.extraLarge : SPACING.large,
  },
  quickAction: {
    flex: 1,
    // Leaves room for the grid gap while keeping two items per row
    flexBasis: '45%',
    justifyContent: 'flex-start',
    minHeight: isTablet ? CONTROL_HEIGHTS.large : CONTROL_HEIGHTS.small,
    borderRadius: isTablet ? BORDER_RADII.large : BORDER_RADII.medium,
    backgroundColor: COLORS.inputBackground,
    paddingHorizontal: isTablet ? SPACING.large : SPACING.medium,
    gap: isTablet ? SPACING.medium : SPACING.small,
  },
  label: {
    ...TYPOGRAPHY.label,
    flexShrink: 1,
    color: COLORS.text,
  },
  primaryLabel: {
    flex: 1,
    color: COLORS.onPrimary,
  },
  quickActionLabel: {
    flex: 1,
  },
  centeredLabel: {
    textAlign: 'center',
  },
  arrow: {
    width: ARROW_BACKGROUND_SIZE,
    height: ARROW_BACKGROUND_SIZE,
    borderRadius: ARROW_BACKGROUND_SIZE / 2,
    backgroundColor: COLORS.primaryIconBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowIcon: {
    fontSize: isTablet ? ICON_SIZES.medium : ICON_SIZES.small,
    color: COLORS.onPrimary,
  },
});

export default styles;
