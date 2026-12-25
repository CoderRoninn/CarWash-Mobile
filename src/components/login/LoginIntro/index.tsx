import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import type { LoginIntroProps } from './props';
import createStyles from './styles';

const LoginIntro = ({ size, width }: LoginIntroProps) => {
  const { t } = useTranslation();
  // Reuses the layout styles until size or width changes.
  const styles = useMemo(() => createStyles(size, width), [size, width]);
  // Keeps the intended line breaks on the regular layout.
  const lineBreak = size === 'large' ? ' ' : '\n';

  return (
    <View style={styles.intro}>
      <Text
        accessibilityRole="header"
        style={styles.headline}
      >
        {t('login.intro.headline', { lineBreak })}
      </Text>
      <Text style={styles.description}>
        {t('login.intro.description', { lineBreak })}
      </Text>
    </View>
  );
};

export default LoginIntro;
