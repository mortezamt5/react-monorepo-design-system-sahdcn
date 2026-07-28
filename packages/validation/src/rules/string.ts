import { z } from 'zod';

import { ValidationKeys } from '../constants/validation-keys';
import { validationMessage } from '../helpers/messages';

export const string = () =>
  z.string({
    error: validationMessage(ValidationKeys.InvalidType),
  });

export const requiredString = () =>
  string()
    .trim()
    .min(1, {
      message: validationMessage(ValidationKeys.Required),
    });

export const optionalString = () => string().trim().optional();

export const nullableString = () => string().trim().nullable();

export const minLength = (length: number, key = ValidationKeys.MinLength) =>
  string().min(length, {
    message: validationMessage(key, { count: length }),
  });

export const maxLength = (length: number, key = ValidationKeys.MaxLength) =>
  string().max(length, {
    message: validationMessage(key, { count: length }),
  });
