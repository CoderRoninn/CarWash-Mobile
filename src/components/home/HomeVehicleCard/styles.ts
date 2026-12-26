import { StyleSheet } from 'react-native';
import { BORDER_RADII, BORDER_WIDTHS, COLORS, CONTROL_HEIGHTS, ICON_SIZES, SPACING, TYPOGRAPHY } from '../../../const/theme';
import { isTablet } from '../../../utils/responsive';

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: isTablet ? SPACING.large : SPACING.medium,
    paddingVertical: isTablet ? SPACING.medium : SPACING.small,
    gap: isTablet ? SPACING.small : SPACING.extraSmall,
    borderRadius: isTablet ? BORDER_RADII.extraLarge : BORDER_RADII.large,
    borderWidth: BORDER_WIDTHS.thin,
    borderColor: COLORS.border,
    backgroundColor: COLORS.inputBackground,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.small,
  },
  title: {
    ...TYPOGRAPHY.caption,
    color: COLORS.secondaryText,
  },
  change: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.extraSmall,
  },
  changeText: {
    ...TYPOGRAPHY.label,
    color: COLORS.text,
  },
  chevron: {
    fontSize: isTablet ? ICON_SIZES.medium : ICON_SIZES.small,
    color: COLORS.text,
  },
  model: {
    ...TYPOGRAPHY.title,
    flex: 1,
    color: COLORS.text,
  },
  plate: {
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    backgroundColor: COLORS.onPrimary,
    borderWidth: BORDER_WIDTHS.thin,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADII.small,
  },
  country: {
    ...TYPOGRAPHY.caption,
    color: COLORS.onPrimary,
    backgroundColor: COLORS.plateStrip,
    padding: SPACING.extraSmall,
  },
  registration: {
    ...TYPOGRAPHY.label,
    color: COLORS.text,
    paddingHorizontal: SPACING.small,
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.small,
    minHeight: isTablet ? CONTROL_HEIGHTS.large : CONTROL_HEIGHTS.small,
  },
  details: {
    flex: 1,
    gap: SPACING.extraSmall,
  },
  lastWash: {
    ...TYPOGRAPHY.label,
    color: COLORS.text,
  },
  recommendation: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.secondaryText,
  },
  logo: {
    width: isTablet ? ICON_SIZES.massive : ICON_SIZES.huge,
    aspectRatio: 1,
  },
});

export default styles;
