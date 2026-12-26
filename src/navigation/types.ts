import { SCREENS } from '../const/screens';

export type TabParamList = {
  [SCREENS.HOME]: undefined;
  [SCREENS.APPOINTMENTS]: undefined;
  [SCREENS.VEHICLES]: undefined;
  [SCREENS.PROFILE]: undefined;
};

export type RootStackParamList = {
  [SCREENS.LOGIN]: undefined;
  [SCREENS.TABS]: undefined;
};
