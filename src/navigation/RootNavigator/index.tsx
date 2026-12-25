import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SCREENS } from '../../const/screens';
import { COLORS } from '../../const/theme';
import Login from '../../screens/Login';
import TabNavigator from '../TabNavigator';
import type { RootStackParamList } from '../types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => (
  <Stack.Navigator
    initialRouteName={SCREENS.LOGIN}
    screenOptions={{
      headerShown: false,
      contentStyle: { backgroundColor: COLORS.background },
    }}
  >
    <Stack.Screen name={SCREENS.LOGIN} component={Login} />
    <Stack.Screen name={SCREENS.TABS} component={TabNavigator} />
  </Stack.Navigator>
);

export default RootNavigator;
