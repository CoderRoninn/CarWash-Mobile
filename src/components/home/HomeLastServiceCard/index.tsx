import Ionicons from '@expo/vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import Button, { ButtonArrow } from '../../primitives/Button';
import styles from './styles';

const HomeLastServiceCard = () => {
  const { t } = useTranslation();

  return (
    <View style={styles.card}>
      <View style={styles.summary}>
        <View style={styles.service}>
          <View style={styles.badge}>
            <Ionicons name="car-sport-outline" style={styles.car} />
            <Ionicons name="sparkles" style={styles.sparkles} />
          </View>
          <View style={styles.details}>
            <Text style={styles.name}>{t('home.lastService.name')}</Text>
            <View style={styles.dateRow}>
              <Ionicons name="calendar-outline" style={styles.calendar} />
              <Text style={styles.date}>{t('home.lastService.date')}</Text>
            </View>
          </View>
        </View>
        <View style={styles.payment}>
          <Text style={styles.paid}>{t('home.lastService.paid')}</Text>
          <Text style={styles.amount}>{t('home.lastService.amount')}</Text>
        </View>
      </View>
      <Button
        variant="primaryCentered"
        label={t('home.lastService.rebook')}
        trailingIcon={<ButtonArrow />}
      />
    </View>
  );
};

export default HomeLastServiceCard;
