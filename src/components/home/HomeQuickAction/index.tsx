import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Button from '../../primitives/Button';
import type { HomeQuickActionProps } from './props';
import styles from './styles';

const HomeQuickAction = ({ icon, label }: HomeQuickActionProps) => {

  return (
    <Button
      variant="quickAction"
      label={label}
      leadingIcon={
        <MaterialCommunityIcons name={icon} style={styles.icon} />
      }
    />
  );
};

export default HomeQuickAction;
