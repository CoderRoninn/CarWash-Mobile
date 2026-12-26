import { StyleSheet } from 'react-native';
import { BORDER_RADII, BORDER_WIDTHS, COLORS, CONTROL_HEIGHTS, ICON_SIZES, SPACING, TYPOGRAPHY } from '../../../const/theme';
import { isTablet } from '../../../utils/responsive';

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: isTablet ? SPACING.large : SPACING.medium,
    paddingVertical: isTablet ? SPACING.large : SPACING.medium,
    gap: isTablet ? SPACING.medium : SPACING.small,
    borderWidth: BORDER_WIDTHS.thin,
    borderRadius: isTablet ? BORDER_RADII.extraLarge : BORDER_RADII.large,
    borderColor: COLORS.border,
    backgroundColor: COLORS.inputBackground,
  },
  summary: {
    flexDirection: 'column',
    gap: isTablet ? SPACING.medium : SPACING.small,
  },
  service: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: isTablet ? SPACING.medium : SPACING.small,
  },
  badge: {
    width: isTablet ? CONTROL_HEIGHTS.extraLarge : CONTROL_HEIGHTS.medium,
    aspectRatio: 1,
    borderRadius: isTablet ? BORDER_RADII.extraLarge : BORDER_RADII.large,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: SPACING.medium,
    backgroundColor: COLORS.banner,
  },
  car: {
    fontSize: isTablet ? ICON_SIZES.huge : ICON_SIZES.extraLarge,
    color: COLORS.text,
  },
  sparkles: {
    position: 'absolute',
    top: SPACING.extraSmall,
    right: SPACING.small,
    fontSize: isTablet ? ICON_SIZES.medium : ICON_SIZES.small,
    color: COLORS.accent,
  },
  details: {
    flex: 1,
    gap: SPACING.extraSmall,
  },
  name: {
    ...TYPOGRAPHY.label,
    color: COLORS.text,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.small,
  },
  calendar: {
    fontSize: isTablet ? ICON_SIZES.medium : ICON_SIZES.small,
    color: COLORS.secondaryText,
  },
  date: {
    ...TYPOGRAPHY.body,
    flexShrink: 1,
    color: COLORS.secondaryText,
  },
  payment: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.extraSmall,
    borderColor: COLORS.border,
    borderTopWidth: BORDER_WIDTHS.thin,
    paddingTop: isTablet ? SPACING.medium : SPACING.small,
  },
  paid: {
    ...TYPOGRAPHY.label,
    flexShrink: 1,
    color: COLORS.text,
  },
  amount: {
    ...TYPOGRAPHY.title,
    color: COLORS.text,
  },
});

export default styles;
