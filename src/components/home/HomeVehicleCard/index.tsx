import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import type { HomeVehicleCardProps } from './props';
import styles from './styles';

const HomeVehicleCard = ({ vehicle }: HomeVehicleCardProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.title}>{t('home.vehicle.title')}</Text>
        <Pressable disabled style={styles.change}>
          <Text style={styles.changeText}>{t('home.vehicle.change')}</Text>
          <Ionicons name="chevron-forward" style={styles.chevron} />
        </Pressable>
      </View>
      <View style={styles.row}>
        <Text style={styles.model} numberOfLines={1} adjustsFontSizeToFit>{vehicle.name}</Text>
        <View style={styles.plate}>
          <Text style={styles.country}>{vehicle.country}</Text>
          <Text style={styles.registration}>{vehicle.plate}</Text>
        </View>
      </View>
      <View style={styles.summary}>
        <View style={styles.details}>
          <Text style={styles.lastWash}>{t('home.vehicle.lastWash')}</Text>
          <Text style={styles.recommendation}>{t('home.vehicle.recommendation')}</Text>
        </View>
        <Image source={vehicle.logo} contentFit="contain" style={styles.logo} />
      </View>
    </View>
  );
};

export default HomeVehicleCard;
