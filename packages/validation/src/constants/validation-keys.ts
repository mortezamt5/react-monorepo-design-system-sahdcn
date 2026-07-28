export const ValidationKeys = {
  Required: 'validation.required',

  Invalid: 'validation.invalid',

  Email: 'validation.email',

  Url: 'validation.url',

  Hostname: 'validation.hostname',
    
  IPv4: 'validation.ipv4',

  IPv6: 'validation.ipv6',

  IP: 'validation.ip',

  Port: 'validation.port',

  Username: 'validation.username',

  Password: 'validation.password',

  MinLength: 'validation.minLength',

  MaxLength: 'validation.maxLength',

  Min: 'validation.min',

  Max: 'validation.max',

  Pattern: 'validation.pattern',

  Integer: 'validation.integer',

  Positive: 'validation.positive',

  Negative: 'validation.negative',

  NonNegative: 'validation.nonNegative',

  NonPositive: 'validation.nonPositive',

  InvalidType: 'validation.invalidType',

  TooSmall: 'validation.tooSmall',

  TooBig: 'validation.tooBig',
} as const;

export type ValidationKey = (typeof ValidationKeys)[keyof typeof ValidationKeys];
