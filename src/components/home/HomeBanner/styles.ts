import { StyleSheet } from 'react-native';
import { BORDER_RADII, BORDER_WIDTHS, COLORS, SPACING, TYPOGRAPHY } from '../../../const/theme';
import { isTablet } from '../../../utils/responsive';

const HEADLIGHT_WIDTH = '50%';
const HEADLIGHT_ASPECT_RATIO = 480 / 240;
const INDICATOR_SIZE = isTablet ? 16 : 12;

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    backgroundColor: COLORS.banner,
    borderRadius: isTablet ? BORDER_RADII.extraLarge : BORDER_RADII.large,
    borderColor: COLORS.border,
    borderWidth: BORDER_WIDTHS.thin,
  },
  copy: {
    width: HEADLIGHT_WIDTH,
    paddingLeft: isTablet ? SPACING.large : SPACING.medium,
    paddingVertical: SPACING.medium,
    gap: SPACING.small,
  },
  indicator: {
    width: INDICATOR_SIZE,
    height: INDICATOR_SIZE,
    borderRadius: INDICATOR_SIZE / 2,
    backgroundColor: COLORS.accent,
  },
  title: {
    ...TYPOGRAPHY.caption,
    color: COLORS.tagline,
  },
  image: {
    flex: 1,
    aspectRatio: HEADLIGHT_ASPECT_RATIO,
    alignSelf: 'flex-end',
  },
});

export default styles;
