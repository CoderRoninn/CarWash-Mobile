import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { isTablet } from '../../../utils/responsive';
import styles from './styles';

const HomeIntro = () => {
  const { t } = useTranslation();
  const lineBreak = isTablet ? ' ' : '\n';

  return (
    <View style={styles.intro}>
      <Text style={styles.welcome}>{t('home.intro.welcome')}</Text>
      <Text style={styles.headline}>
        {t('home.intro.headline', { lineBreak })}
      </Text>
    </View>
  );
};

export default HomeIntro;
