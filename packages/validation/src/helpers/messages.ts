import type { ValidationKey } from '../constants/validation-keys';

export function validationMessage(key: ValidationKey): string {
  return key;
}
