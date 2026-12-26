import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, View } from 'react-native';
import { SPACING } from '../../../const/theme';
import LoginHeader from '../../login/LoginHeader';
import type { HomeHeaderProps } from './props';
import styles from './styles';

const HomeHeader = ({ onProfilePress }: HomeHeaderProps) => {
  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <LoginHeader variant="compact" />
      </View>
      <Pressable
        disabled
        hitSlop={SPACING.extraSmall}
        style={styles.action}
      >
        <Ionicons name="notifications-outline" style={styles.icon} />
        <View style={styles.indicator} />
      </Pressable>
      <Pressable
        onPress={onProfilePress}
        hitSlop={SPACING.extraSmall}
        style={styles.action}
      >
        <Ionicons name="person-outline" style={styles.icon} />
      </Pressable>
    </View>
  );
};

export default HomeHeader;
