import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { isTablet } from '../../../utils/responsive';
import styles from './styles';

const LoginIntro = () => {
  const { t } = useTranslation();
  // Keep the intended line breaks on phones.
  const lineBreak = isTablet ? ' ' : '\n';

  return (
    <View style={styles.intro}>
      <Text style={styles.headline}>
        {t('login.intro.headline', { lineBreak })}
      </Text>
      <Text style={styles.description}>
        {t('login.intro.description', { lineBreak })}
      </Text>
    </View>
  );
};

export default LoginIntro;
