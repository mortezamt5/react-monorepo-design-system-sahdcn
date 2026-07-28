import type { ValidationKey } from '../constants/validation-keys';

export interface ValidationMessageValues {
  [key: string]: unknown;
}

export interface ValidationMessage {
  key: ValidationKey;
  values?: ValidationMessageValues;
}

export interface ValidationError {
  path: string;
  message: ValidationMessage;
}
