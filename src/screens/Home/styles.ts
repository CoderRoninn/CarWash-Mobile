import { StyleSheet } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../const/theme';
import { isTablet } from '../../utils/responsive';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  column: {
    gap: isTablet ? SPACING.huge : SPACING.extraLarge,
    paddingBottom: isTablet ? SPACING.huge : SPACING.extraLarge,
  },
  section: {
    gap: isTablet ? SPACING.medium : SPACING.small,
  },
  sectionTitle: {
    ...TYPOGRAPHY.title,
    color: COLORS.text,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: isTablet ? SPACING.medium : SPACING.small,
  },
});

export default styles;
