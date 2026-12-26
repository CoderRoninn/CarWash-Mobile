import type { ReactNode } from 'react';

export type ButtonProps = {
  label: string;
  variant: 'primary' | 'primaryCentered' | 'outline' | 'quickAction';

  onPress?: () => void;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
};
