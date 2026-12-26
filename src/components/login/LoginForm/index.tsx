import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import Button, { ButtonArrow } from '../../primitives/Button';
import type { LoginFormProps } from './props';
import styles from './styles';

const GOOGLE_ICON = require('../../../../assets/images/google.svg');

const LoginForm = ({ onContinue }: LoginFormProps) => {
  const { t } = useTranslation();

  return (
    <View>
      <View style={styles.phoneSection}>
        <View style={styles.field}>
          <Text style={styles.label}>{t('login.form.phoneLabel')}</Text>
          <View style={styles.phone}>
            <Text style={styles.number}>{t('login.form.phoneCountryCode')}</Text>
            <View style={styles.separator} />
            <Text style={styles.number}>{t('login.form.phonePlaceholder')}</Text>
          </View>
        </View>
        <Button
          variant="primary"
          label={t('login.form.sendVerificationCode')}
          trailingIcon={<ButtonArrow />}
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
          label={t('login.form.continueWithGoogle')}
          onPress={onContinue}
          leadingIcon={
            <Image
              source={GOOGLE_ICON}
              style={styles.socialIcon}
            />
          }
        />
        <Button
          variant="outline"
          label={t('login.form.continueWithApple')}
          leadingIcon={<Ionicons name="logo-apple" style={styles.appleIcon} />}
        />
      </View>
    </View>
  );
};

export default LoginForm;
