import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import type { LoginHeaderProps } from './props';
import headerStyles from './styles';

const ARIN_LOGO = require('../../../../assets/images/arin-logo.svg');

const LoginHeader = ({ size }: LoginHeaderProps) => {
  const { t } = useTranslation();
  const styles = headerStyles[size];
  return (
    <View accessible accessibilityRole="header" style={styles.brand}>
      <Image
        source={ARIN_LOGO}
        style={styles.logo}
        contentFit="contain"
        accessible={false}
      />
      <View style={styles.brandText}>
        <Text style={styles.name}>{t('login.header.brand')}</Text>
        <Text style={styles.tagline}>{t('login.header.tagline')}</Text>
      </View>
    </View>
  );
};

export default LoginHeader;
