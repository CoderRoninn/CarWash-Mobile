import { useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LoginCar from '../../components/login/LoginCar';
import LoginForm from '../../components/login/LoginForm';
import LoginHeader from '../../components/login/LoginHeader';
import LoginIntro from '../../components/login/LoginIntro';
import { getResponsiveLayout } from '../../utils/responsive';
import styles from './styles';

const Login = () => {
  const { width } = useWindowDimensions();
  const { isTabletLayout, size } = getResponsiveLayout(width);

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.column, isTabletLayout && styles.tabletColumn]}>
        <LoginHeader size={size} />
        <LoginCar />
        <LoginIntro size={size} width={width} />
        <LoginForm size={size} />
      </View>
    </SafeAreaView>
  );
};

export default Login;
