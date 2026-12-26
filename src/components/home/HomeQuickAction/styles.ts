import { StyleSheet } from 'react-native';
import { COLORS, ICON_SIZES } from '../../../const/theme';
import { isTablet } from '../../../utils/responsive';

const styles = StyleSheet.create({
  icon: {
    fontSize: isTablet ? ICON_SIZES.large : ICON_SIZES.medium,
    width: isTablet ? ICON_SIZES.large : ICON_SIZES.medium,
    color: COLORS.text,
    textAlign: 'center',
  },
});

export default styles;
