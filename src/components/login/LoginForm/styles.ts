import { StyleSheet } from 'react-native';
import { BORDER_RADII, BORDER_WIDTHS, COLORS, CONTROL_HEIGHTS, ICON_SIZES, SPACING, TYPOGRAPHY } from '../../../const/theme';
import { isTablet } from '../../../utils/responsive';

const SEPARATOR_HEIGHT = isTablet ? 28 : 24;

const styles = StyleSheet.create({
  phoneSection: {
    gap: isTablet ? SPACING.extraLarge : SPACING.large,
  },
  field: {
    gap: SPACING.small,
  },
  label: {
    ...TYPOGRAPHY.caption,
    color: COLORS.secondaryText,
  },
  phone: {
    minHeight: isTablet ? CONTROL_HEIGHTS.extraLarge : CONTROL_HEIGHTS.medium,
    paddingHorizontal: isTablet ? SPACING.huge : SPACING.extraLarge,
    paddingVertical: SPACING.small,
    flexDirection: 'row',
    alignItems: 'center',
    gap: isTablet ? SPACING.extraLarge : SPACING.large,
    borderRadius: isTablet ? BORDER_RADII.extraLarge : BORDER_RADII.large,
    borderColor: COLORS.border,
    borderWidth: BORDER_WIDTHS.thin,
    backgroundColor: COLORS.inputBackground,
  },
  number: {
    ...TYPOGRAPHY.label,
    flexShrink: 1,
    color: COLORS.inputText,
  },
  separator: {
    width: BORDER_WIDTHS.thin,
    height: SEPARATOR_HEIGHT,
    backgroundColor: COLORS.inputSeparator,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: isTablet ? SPACING.extraLarge : SPACING.large,
    marginVertical: isTablet ? SPACING.large : SPACING.medium,
  },
  line: {
    flex: 1,
    height: BORDER_WIDTHS.thin,
    backgroundColor: COLORS.divider,
  },
  providers: {
    gap: isTablet ? SPACING.large : SPACING.medium,
  },
  socialIcon: {
    width: isTablet ? ICON_SIZES.large : ICON_SIZES.medium,
    height: isTablet ? ICON_SIZES.large : ICON_SIZES.medium,
  },
  appleIcon: {
    fontSize: isTablet ? ICON_SIZES.large : ICON_SIZES.medium,
    color: COLORS.text,
  },
});

export default styles;
