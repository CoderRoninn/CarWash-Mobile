import { StyleSheet } from 'react-native';
import { COLORS, SIZES, SPACING, type LayoutSize } from '../../const/theme';
import { getLayoutTheme } from '../../utils/responsive';

// Creates the screen styles for each supported layout size.
const createStyles = (size: LayoutSize) => {
  const { isLarge } = getLayoutTheme(size);

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
      alignItems: 'center',
    },
    column: {
      width: SIZES.contentWidth,
      paddingVertical: isLarge ? SPACING.huge : SPACING.extraLarge,
      gap: isLarge ? SPACING.huge : SPACING.extraLarge,
    },
  });
};

const styles = {
  regular: createStyles('regular'),
  large: createStyles('large'),
};

export default styles;
