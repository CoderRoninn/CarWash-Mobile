import type MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { ComponentProps } from 'react';

export type HomeQuickActionProps = {

  icon: ComponentProps<typeof MaterialCommunityIcons>['name'];
  label: string;
};
