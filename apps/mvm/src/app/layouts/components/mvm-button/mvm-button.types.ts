import type { ReactNode } from 'react';

import type { ButtonProps } from '@repo/ui';

export type MvMButtonAction =
  | 'default'
  | 'call'
  | 'accept'
  | 'reject'
  | 'hangup'
  | 'hold'
  | 'resume'
  | 'ringing'
  | 'success'
  | 'warning'
  | 'danger';

export interface MvMButtonProps extends ButtonProps {
  action?: MvMButtonAction;

  loading?: boolean;

  loadingText?: ReactNode;

  leftIcon?: React.ElementType;

  rightIcon?: ReactNode;
}
