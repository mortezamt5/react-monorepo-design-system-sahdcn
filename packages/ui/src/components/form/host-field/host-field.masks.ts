import type { HostType } from './host-field.types';

export const IPV4_MASK = '999.999.999.999';

export const IPV6_MASK = '****:****:****:****:****:****:****:****';

export const MAC_MASK = 'AA:AA:AA:AA:AA:AA';

export function getMask(type: HostType): string | undefined {
  switch (type) {
    case 'ipv4':
      return IPV4_MASK;

    case 'ipv6':
      return IPV6_MASK;

    case 'mac':
      return MAC_MASK;

    case 'domain':
    default:
      return undefined;
  }
}

export function hasMask(type: HostType): boolean {
  return type === 'ipv4' || type === 'ipv6' || type === 'mac';
}

export function getInputMode(type: HostType): React.HTMLAttributes<HTMLInputElement>['inputMode'] {
  switch (type) {
    case 'ipv4':
      return 'numeric';

    case 'ipv6':
    case 'mac':
    case 'domain':
    default:
      return 'text';
  }
}

export function getAutoComplete(
  type: HostType,
): React.InputHTMLAttributes<HTMLInputElement>['autoComplete'] {
  switch (type) {
    case 'domain':
    case 'ipv4':
    case 'ipv6':
      return 'url';

    case 'mac':
    default:
      return 'off';
  }
}
