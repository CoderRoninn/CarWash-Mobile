import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomeBanner from '../../components/home/HomeBanner';
import HomeHeader from '../../components/home/HomeHeader';
import HomeIntro from '../../components/home/HomeIntro';
import HomeLastServiceCard from '../../components/home/HomeLastServiceCard';
import HomeQuickAction from '../../components/home/HomeQuickAction';
import HomeVehicleCard from '../../components/home/HomeVehicleCard';
import { SCREENS } from '../../const/screens';
import { QUICK_ACTIONS } from '../../data/quickActions';
import { SAMPLE_VEHICLE } from '../../data/sampleVehicle';
import type { RootStackParamList } from '../../navigation/types';
import styles from './styles';

const Home = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { t } = useTranslation();
  const { width } = useWindowDimensions();
  const horizontalPadding = width * 0.05;

  const handleProfilePress = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.replace(SCREENS.LOGIN);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { paddingHorizontal: horizontalPadding }]}>
      <ScrollView contentContainerStyle={styles.column}>
        <HomeHeader onProfilePress={handleProfilePress} />
        <HomeIntro />
        <HomeBanner />
        <HomeVehicleCard vehicle={SAMPLE_VEHICLE} />
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {t('home.actions.title')}
          </Text>
          <View style={styles.actionGrid}>
            {QUICK_ACTIONS.map(({ id, icon }) => (
              <HomeQuickAction
                key={id}
                icon={icon}
                label={t(`home.actions.${id}`)}
              />
            ))}
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {t('home.lastService.title')}
          </Text>
          <HomeLastServiceCard />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;
