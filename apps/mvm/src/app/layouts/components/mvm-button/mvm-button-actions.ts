import {
  BellRing,
  Pause,
  Phone,
  PhoneIncoming,
  PhoneOff,
  Play,
  ShieldCheck,
  TriangleAlert,
} from '@repo/icons';

import type { MvMButtonAction } from './mvm-button.types';

export interface ButtonActionConfig {
  icon?: React.ElementType;

  className: string;
}

export const actionConfig: Record<MvMButtonAction, ButtonActionConfig> = {
  default: {
    className: 'bg-primary text-primary-foreground hover:brightness-110',
  },

  call: {
    icon: Phone,
    className: 'bg-emerald-600 hover:bg-emerald-500 text-white',
  },

  accept: {
    icon: PhoneIncoming,
    className: 'bg-green-600 hover:bg-green-500 text-white',
  },

  reject: {
    icon: PhoneOff,
    className: 'bg-red-500 hover:bg-red-400 text-white',
  },

  hangup: {
    icon: PhoneOff,
    className: 'bg-red-700 hover:bg-red-600 text-white',
  },

  hold: {
    icon: Pause,
    className: 'bg-yellow-500 hover:bg-yellow-400 text-black',
  },

  resume: {
    icon: Play,
    className: 'bg-sky-600 hover:bg-sky-500 text-white',
  },

  ringing: {
    icon: BellRing,
    className: 'bg-cyan-600 text-white hover:bg-cyan-500 animate-pulse',
  },

  success: {
    icon: ShieldCheck,
    className: 'bg-green-600 hover:bg-green-500 text-white',
  },

  warning: {
    icon: TriangleAlert,
    className: 'bg-orange-500 hover:bg-orange-400 text-black',
  },

  danger: {
    icon: TriangleAlert,
    className: 'bg-destructive text-white hover:brightness-110',
  },
};
