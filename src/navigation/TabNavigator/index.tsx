import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SCREENS } from '../../const/screens';
import { COLORS } from '../../const/theme';
import Appointments from '../../screens/Appointments';
import Home from '../../screens/Home';
import Profile from '../../screens/Profile';
import Vehicles from '../../screens/Vehicles';
import type { TabParamList } from '../types';
import styles, { TAB_BAR_HEIGHT, TAB_BAR_ICON_SIZE } from './styles';

const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigator = () => {
  const { t } = useTranslation();
  const { bottom } = useSafeAreaInsets();

  return (
    <Tab.Navigator
      initialRouteName={SCREENS.HOME}
      screenOptions={{
        headerShown: false,
        sceneStyle: styles.scene,
        tabBarActiveTintColor: COLORS.text,
        tabBarInactiveTintColor: COLORS.primary,
        tabBarStyle: [styles.bar, { height: TAB_BAR_HEIGHT + bottom }],
        tabBarIconSize: TAB_BAR_ICON_SIZE,
        tabBarLabelStyle: styles.label,
        tabBarButton: (props) => (
          <Pressable
            onPress={props.onPress}
            onLongPress={props.onLongPress}
            testID={props.testID}
            style={[props.style, styles.button]}
          >
            <View style={[styles.indicator, !props['aria-selected'] && styles.inactiveIndicator]} />
            <View style={styles.buttonContent}>{props.children}</View>
          </Pressable>
        ),
      }}
    >
      <Tab.Screen
        name={SCREENS.HOME}
        component={Home}
        options={{
          tabBarLabel: t('tabs.home'),
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialCommunityIcons name={focused ? 'home' : 'home-outline'} color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name={SCREENS.APPOINTMENTS}
        component={Appointments}
        options={{
          tabBarLabel: t('tabs.appointments'),
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialCommunityIcons
              name={focused ? 'calendar-check' : 'calendar-check-outline'}
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tab.Screen
        name={SCREENS.VEHICLES}
        component={Vehicles}
        options={{
          tabBarLabel: t('tabs.vehicles'),
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialCommunityIcons name={focused ? 'car' : 'car-outline'} color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name={SCREENS.PROFILE}
        component={Profile}
        options={{
          tabBarLabel: t('tabs.profile'),
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialCommunityIcons
              name={focused ? 'account' : 'account-outline'}
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
