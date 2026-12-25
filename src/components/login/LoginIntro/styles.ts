import { StyleSheet } from 'react-native';
import { COLORS, SPACING, type LayoutSize } from '../../../const/theme';
import { getLayoutTheme } from '../../../utils/responsive';

const HEADLINE_WIDTH_RATIO = 0.093;
const MAX_PHONE_HEADLINE_SIZE = 42;

const createStyles = (size: LayoutSize, width: number) => {
  const { isLarge, typography } = getLayoutTheme(size);
  // Scales the login headline independently of the shared typography styles.
  const fontSize = isLarge
    ? typography.headline.fontSize
    : Math.min(width * HEADLINE_WIDTH_RATIO, MAX_PHONE_HEADLINE_SIZE);

  return StyleSheet.create({
    intro: {
      gap: SPACING.small,
    },
    headline: {
      ...typography.headline,
      fontSize,
      color: COLORS.text,
    },
    description: {
      ...typography.body,
      color: COLORS.secondaryText,
    },
  });
};

export default createStyles;
