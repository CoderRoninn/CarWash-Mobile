import type { ReactNode } from 'react';
import type { LayoutSize } from '../../../const/theme';

export type ButtonProps = {
  label: string;
  variant: 'primary' | 'outline';
  size?: LayoutSize;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
};
