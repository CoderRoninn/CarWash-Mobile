import { StyleSheet } from 'react-native';
import { COLORS, SIZES, SPACING, type LayoutSize } from '../../../const/theme';
import { getLayoutTheme } from '../../../utils/responsive';

// Creates the form styles for each supported layout size.
const createStyles = (size: LayoutSize) => {
  const { isLarge, control, typography, icons } = getLayoutTheme(size);

  return StyleSheet.create({
    phoneSection: {
      gap: isLarge ? SPACING.extraLarge : SPACING.large,
    },
    field: {
      gap: SPACING.small,
    },
    label: {
      ...typography.label,
      color: COLORS.secondaryText,
    },
    phone: {
      minHeight: control.height,
      paddingHorizontal: isLarge ? SPACING.huge : SPACING.extraLarge,
      paddingVertical: SPACING.small,
      flexDirection: 'row',
      alignItems: 'center',
      gap: isLarge ? SPACING.extraLarge : SPACING.large,
      borderRadius: control.radius,
      borderColor: COLORS.border,
      borderWidth: SIZES.border,
      backgroundColor: COLORS.inputBackground,
    },
    number: {
      ...typography.input,
      flexShrink: 1,
      color: COLORS.inputText,
    },
    separator: {
      width: SIZES.border,
      height: SIZES.phoneInput.separatorHeight[size],
      backgroundColor: COLORS.inputSeparator,
    },
    arrow: {
      width: icons.arrowBackground,
      height: icons.arrowBackground,
      borderRadius: icons.arrowBackground / 2,
      backgroundColor: COLORS.primaryIconBackground,
      alignItems: 'center',
      justifyContent: 'center',
    },
    arrowIcon: {
      fontSize: icons.arrow,
      color: COLORS.onPrimary,
    },
    divider: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: isLarge ? SPACING.extraLarge : SPACING.large,
      marginVertical: isLarge ? SPACING.large : SPACING.medium,
    },
    line: {
      flex: 1,
      height: SIZES.border,
      backgroundColor: COLORS.divider,
    },
    providers: {
      gap: isLarge ? SPACING.large : SPACING.medium,
    },
    socialIcon: {
      width: icons.social,
      height: icons.social,
    },
    appleIcon: {
      fontSize: icons.social,
      color: COLORS.text,
    },
  });
};

const styles = {
  regular: createStyles('regular'),
  large: createStyles('large'),
};

export default styles;
