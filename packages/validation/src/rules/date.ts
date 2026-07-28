import { z } from 'zod';

import { ValidationKeys } from '../constants/validation-keys';
import { validationMessage } from '../helpers/messages';

export const date = () =>
  z.date({
    error: validationMessage(ValidationKeys.Invalid),
  });

export const optionalDate = () => date().optional();

export const nullableDate = () => date().nullable();
