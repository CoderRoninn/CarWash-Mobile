import { StyleSheet } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../../const/theme';
import { isTablet } from '../../../utils/responsive';

const LOGO_WIDTH = isTablet ? 64 : 56;
const LOGO_ASPECT_RATIO = 56 / 42;

const styles = StyleSheet.create({
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.large,
  },
  logo: {
    width: LOGO_WIDTH,
    aspectRatio: LOGO_ASPECT_RATIO,
  },
  brandText: {
    flexShrink: 1,
  },
  name: {
    ...TYPOGRAPHY.heading,
    color: COLORS.text,
  },
  tagline: {
    ...TYPOGRAPHY.body,
    color: COLORS.tagline,
  },
});

export default styles;
