import { StyleSheet, type ViewStyle } from 'react-native';
import { COLORS, SIZES, SPACING, type LayoutSize } from '../../../const/theme';
import { createResponsiveStyles, getLayoutTheme } from '../../../utils/responsive';

// Combines shared dimensions with the styles of each button variant.
const createStyles = (size: LayoutSize) => {
  const { isLarge, control, typography } = getLayoutTheme(size);

  const base: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: control.radius,
    minHeight: control.height,
    paddingHorizontal: isLarge ? SPACING.huge : SPACING.extraLarge,
    paddingVertical: SPACING.small,
  };

  const styles = StyleSheet.create({
    primary: {
      ...base,
      gap: SPACING.small,
      backgroundColor: COLORS.primary,
    },
    outline: {
      ...base,
      gap: isLarge ? SPACING.extraLarge : SPACING.large,
      borderColor: COLORS.border,
      borderWidth: SIZES.border,
    },
    outlineLabel: {
      ...typography.button,
      flexShrink: 1,
      color: COLORS.text,
    },
    primaryLabel: {
      ...typography.button,
      flex: 1,
      color: COLORS.onPrimary,
    },
  });

  return {
    primary: {
      container: styles.primary,
      label: styles.primaryLabel,
    },
    outline: {
      container: styles.outline,
      label: styles.outlineLabel,
    },
  };
};

const styles = createResponsiveStyles(createStyles);

export default styles;
