import { Image } from 'expo-image';
import styles from './styles';
const LOGIN_CAR_IMAGE = require('../../../../assets/images/login-car.webp');

const LoginCar = () => (
  <Image
    source={LOGIN_CAR_IMAGE}
    style={styles.image}
    contentFit="contain"
    accessible={false}
  />
);

export default LoginCar;
