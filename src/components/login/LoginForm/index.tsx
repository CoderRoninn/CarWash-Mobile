import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import Button from '../../primitives/Button';
import type { LoginFormProps } from './props';
import formStyles from './styles';

const GOOGLE_ICON = require('../../../../assets/images/google.svg');

const LoginForm = ({ size }: LoginFormProps) => {
  const { t } = useTranslation();
  const styles = formStyles[size];

  return (
    <View>
      <View style={styles.phoneSection}>
        <View style={styles.field}>
          <Text style={styles.label}>{t('login.form.phoneLabel')}</Text>
          <View accessible style={styles.phone}>
            <Text style={styles.number}>{t('login.form.phoneCountryCode')}</Text>
            <View style={styles.separator} />
            <Text style={styles.number}>{t('login.form.phonePlaceholder')}</Text>
          </View>
        </View>
        <Button
          variant="primary"
          size={size}
          label={t('login.form.sendVerificationCode')}
          trailingIcon={
            <View style={styles.arrow}>
              <Ionicons
                name="arrow-forward"
                style={styles.arrowIcon}
              />
            </View>
          }
        />
      </View>

      <View style={styles.divider}>
        <View style={styles.line} />
        <Text style={styles.label}>{t('login.form.or')}</Text>
        <View style={styles.line} />
      </View>

      <View style={styles.providers}>
        <Button
          variant="outline"
          size={size}
          label={t('login.form.continueWithGoogle')}
          leadingIcon={
            <Image
              source={GOOGLE_ICON}
              style={styles.socialIcon}
              accessible={false}
            />
          }
        />
        <Button
          variant="outline"
          size={size}
          label={t('login.form.continueWithApple')}
          leadingIcon={<Ionicons name="logo-apple" style={styles.appleIcon} />}
        />
      </View>
    </View>
  );
};

export default LoginForm;
