import { Pressable, Text } from 'react-native';
import type { ButtonProps } from './props';
import buttonStyles from './styles';

const Button = ({
  label,
  variant,
  size = 'regular',
  leadingIcon,
  trailingIcon,
}: ButtonProps) => {
  const styles = buttonStyles[size][variant];

  return (
    <Pressable
      disabled
      accessibilityRole="button"
      accessibilityLabel={label}
      style={styles.container}
    >
      {leadingIcon}
      <Text style={styles.label}>{label}</Text>
      {trailingIcon}
    </Pressable>
  );
};

export default Button;
