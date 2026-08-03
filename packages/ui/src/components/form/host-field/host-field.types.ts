// host-field.types.ts

import type { ChangeEvent, ReactNode } from 'react';
import type { Control, FieldPath, FieldValues } from 'react-hook-form';

export type HostType = 'ipv4' | 'ipv6' | 'domain' | 'mac';

export interface HostFieldProps<TFieldValues extends FieldValues = FieldValues> {
  // React Hook Form
  control?: Control<TFieldValues>;
  name?: FieldPath<TFieldValues>;

  // Controlled
  value?: string;
  onChange?: (value: string) => void;

  // Uncontrolled
  defaultValue?: string;

  // Native events
  onBlur?: () => void;
  onFocus?: () => void;
  onInput?: (event: ChangeEvent<HTMLInputElement>) => void;

  label?: ReactNode;
  placeholder?: string;
  helperText?: ReactNode;

  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  autoFocus?: boolean;

  className?: string;

  type?: HostType;
  allowedTypes?: HostType[];

  masked?: boolean;
  validate?: boolean;

  allowPort?: boolean;
  allowProtocol?: boolean;
  allowLocalhost?: boolean;
  allowEmpty?: boolean;

  error?: boolean;
  errorMessage?: ReactNode;

  errorFormatter?: (key: string, params?: Record<string, unknown>) => string;
}
