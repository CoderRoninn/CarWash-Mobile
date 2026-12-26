import { StyleSheet } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../../const/theme';

const styles = StyleSheet.create({
  intro: {
    gap: SPACING.extraSmall,
  },
  welcome: {
    ...TYPOGRAPHY.caption,
    color: COLORS.secondaryText,
  },
  headline: {
    ...TYPOGRAPHY.heading,
    color: COLORS.text,
  },
});

export default styles;
