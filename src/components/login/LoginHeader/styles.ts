import { StyleSheet } from 'react-native';
import { COLORS, SIZES, SPACING, type LayoutSize } from '../../../const/theme';
import { getLayoutTheme } from '../../../utils/responsive';

// Creates the header styles for each supported layout size.
const createStyles = (size: LayoutSize) => {
  const { isLarge, typography } = getLayoutTheme(size);

  return StyleSheet.create({
    brand: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.large,
    },
    logo: {
      width: isLarge ? SIZES.logo.tablet : SIZES.logo.phone,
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

const styles = {
  regular: createStyles('regular'),
  large: createStyles('large'),
};

export default styles;
