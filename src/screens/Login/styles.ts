import { StyleSheet } from 'react-native';
import { COLORS, SIZES, SPACING } from '../../const/theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
  },
  column: {
    width: SIZES.contentWidth,
    paddingVertical: SPACING.extraLarge,
    gap: SPACING.extraLarge,
  },
  tabletColumn: {
    paddingVertical: SPACING.huge,
    gap: SPACING.huge,
  },
});

export default styles;
