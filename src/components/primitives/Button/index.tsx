import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, Text, View } from 'react-native';
import { SPACING } from '../../../const/theme';
import type { ButtonProps } from './props';
import styles from './styles';

export const ButtonArrow = () => {
  return (
    <View style={styles.arrow}>
      <Ionicons name="arrow-forward" style={styles.arrowIcon} />
    </View>
  );
};

const Button = ({
  label,
  variant,
  onPress,
  leadingIcon,
  trailingIcon,
}: ButtonProps) => {
  const isPrimary = variant === 'primary' || variant === 'primaryCentered';
  const isQuickAction = variant === 'quickAction';
  const isCentered = variant === 'primaryCentered';

  return (
    <Pressable
      disabled={!onPress}
      hitSlop={isQuickAction ? SPACING.extraSmall : undefined}
      onPress={onPress}
      style={[
        styles.container,
        isPrimary ? styles.primary : styles.outline,
        isCentered && styles.primaryCentered,
        isQuickAction && styles.quickAction,
      ]}
    >
      {leadingIcon}
      <Text
        style={[
          styles.label,
          isPrimary && styles.primaryLabel,
          isQuickAction && styles.quickActionLabel,
          isCentered && styles.centeredLabel,
        ]}
        numberOfLines={isQuickAction ? 1 : undefined}
        adjustsFontSizeToFit={isQuickAction}
      >
        {label}
      </Text>
      {trailingIcon}
    </Pressable>
  );
};

export default Button;
