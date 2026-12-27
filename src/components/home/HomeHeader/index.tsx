import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import { SPACING } from '../../../const/theme';
import type { HomeHeaderProps } from './props';
import styles from './styles';

const ARIN_LOGO = require('../../../../assets/images/arin-logo.svg');

const HomeHeader = ({ onProfilePress }: HomeHeaderProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <View style={styles.brandContent}>
          <Image
            source={ARIN_LOGO}
            style={styles.logo}
            contentFit="contain"
          />
          <View style={styles.brandText}>
            <Text style={styles.name}>{t('login.header.brand')}</Text>
            <Text style={styles.tagline}>{t('login.header.tagline')}</Text>
          </View>
        </View>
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
