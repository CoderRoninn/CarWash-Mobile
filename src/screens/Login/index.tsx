import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LoginCar from '../../components/login/LoginCar';
import LoginForm from '../../components/login/LoginForm';
import LoginHeader from '../../components/login/LoginHeader';
import LoginIntro from '../../components/login/LoginIntro';
import { SCREENS } from '../../const/screens';
import type { RootStackParamList } from '../../navigation/types';
import styles from './styles';

const Login = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { width } = useWindowDimensions();
  const horizontalPadding = width * 0.05;

  return (
    <SafeAreaView style={[styles.container, { paddingHorizontal: horizontalPadding }]}>
      <LoginHeader />
      <LoginCar />
      <LoginIntro />
      <LoginForm onContinue={() => navigation.navigate(SCREENS.TABS)} />
    </SafeAreaView>
  );
};

export default Login;
