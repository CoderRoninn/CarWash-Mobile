import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import styles from './styles';

const HEADLIGHT = require('../../../../assets/images/home-headlight.webp');

const HomeBanner = () => {
  const { t } = useTranslation();

  return (
    <View style={styles.banner}>
      <View style={styles.copy}>
        <View style={styles.indicator} />
        <Text style={styles.title} numberOfLines={2} adjustsFontSizeToFit>{t('home.banner')}</Text>
      </View>
      <Image source={HEADLIGHT} style={styles.image} contentFit="contain" />
    </View>
  );
};

export default HomeBanner;
