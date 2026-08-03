import {
  DOMAIN_REGEX,
  IPV4_REGEX,
  IPV6_REGEX,
  LOCALHOST_REGEX,
  MAC_REGEX,
  PORT_REGEX,
  PROTOCOL_REGEX,
} from './host-field.constants';
import type { HostType } from './host-field.types';

export function validateIPv4(value: string): boolean {
  return IPV4_REGEX.test(value.trim());
}

export function validateIPv6(value: string): boolean {
  return IPV6_REGEX.test(value.trim());
}

export function validateMac(value: string): boolean {
  return MAC_REGEX.test(value.trim());
}

export function validateDomain(value: string, allowLocalhost = true): boolean {
  const host = value.trim();

  if (allowLocalhost && LOCALHOST_REGEX.test(host)) {
    return true;
  }

  return DOMAIN_REGEX.test(host);
}

export function validatePort(port: string): boolean {
  if (!PORT_REGEX.test(port)) {
    return false;
  }

  const value = Number(port);

  return value >= 1 && value <= 65535;
}

export function validateProtocol(value: string): boolean {
  return PROTOCOL_REGEX.test(value);
}

export function validateHost(
  value: string,
  type: HostType,
  options?: {
    allowLocalhost?: boolean;
  },
): boolean {
  switch (type) {
    case 'ipv4':
      return validateIPv4(value);

    case 'ipv6':
      return validateIPv6(value);

    case 'mac':
      return validateMac(value);

    case 'domain':
      return validateDomain(value, options?.allowLocalhost ?? true);

    default:
      return false;
  }
}
