import { z } from 'zod';

import { ValidationKeys } from '../constants/validation-keys';
import { validationMessage } from '../helpers/messages';

export const number = () =>
  z.number({
    error: validationMessage(ValidationKeys.InvalidType),
  });

export const integer = () =>
  number().int({
    message: validationMessage(ValidationKeys.Integer),
  });

export const positive = () =>
  number().positive({
    message: validationMessage(ValidationKeys.Positive),
  });

export const nonNegative = () =>
  number().nonnegative({
    message: validationMessage(ValidationKeys.NonNegative),
  });

export const min = (value: number) =>
  number().min(value, {
    message: validationMessage(ValidationKeys.Min, { value }),
  });

export const max = (value: number) =>
  number().max(value, {
    message: validationMessage(ValidationKeys.Max, { value }),
  });