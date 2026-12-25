import { StyleSheet } from 'react-native';
import { COLORS, SIZES, SPACING, type LayoutSize } from '../../../const/theme';
import { createResponsiveStyles, getLayoutTheme } from '../../../utils/responsive';

// Creates the header styles for each supported layout size.
const createStyles = (size: LayoutSize) => {
  const { typography } = getLayoutTheme(size);

  return StyleSheet.create({
    brand: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.large,
    },
    logo: {
      width: SIZES.logo[size],
      aspectRatio: SIZES.logo.aspectRatio,
    },
    brandText: {
      flexShrink: 1,
    },
    name: {
      ...typography.brand,
      color: COLORS.text,
    },
    tagline: {
      ...typography.tagline,
      color: COLORS.tagline,
    },
  });
};

const styles = createResponsiveStyles(createStyles);

export default styles;
