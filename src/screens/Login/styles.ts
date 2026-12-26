import { StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../../const/theme';
import { isTablet } from '../../utils/responsive';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    gap: isTablet ? SPACING.huge : SPACING.extraLarge,
  },
});

export default styles;
