import { z } from 'zod';

import { ValidationKeys } from '../constants/validation-keys';
import { validationMessage } from '../helpers/messages';
import { Regex } from '../helpers/regex';

export const hostname = () =>
  z
    .string()
    .trim()
    .regex(Regex.Hostname, {
      message: validationMessage(ValidationKeys.Hostname),
    });

export const ipv4 = () =>
  z
    .string()
    .trim()
    .regex(Regex.IPv4, {
      message: validationMessage(ValidationKeys.IPv4),
    });

export const ipv6 = () =>
  z
    .string()
    .trim()
    .regex(Regex.IPv6, {
      message: validationMessage(ValidationKeys.IPv6),
    });

export const ip = () =>
  z.union([ipv4(), ipv6()], {
    error: validationMessage(ValidationKeys.IP),
  });

export const url = () =>
  z
    .string()
    .trim()
    .regex(Regex.Url, {
      message: validationMessage(ValidationKeys.Url),
    });

export const port = () =>
  z.coerce
    .number()
    .int()
    .min(1)
    .max(65535, {
      message: validationMessage(ValidationKeys.Port),
    });
