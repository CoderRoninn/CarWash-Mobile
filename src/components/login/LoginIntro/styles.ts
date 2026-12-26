import { StyleSheet } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../../const/theme';

const styles = StyleSheet.create({
  intro: {
    gap: SPACING.small,
  },
  headline: {
    ...TYPOGRAPHY.display,
    color: COLORS.text,
  },
  description: {
    ...TYPOGRAPHY.body,
    color: COLORS.secondaryText,
  },
});

export default styles;
