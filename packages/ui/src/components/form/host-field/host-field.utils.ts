import type { HostType } from './host-field.types';
import { DEFAULT_PROTOCOL, PROTOCOL_REGEX } from './host-field.constants';
import {
  validateDomain,
  validateIPv4,
  validateIPv6,
  validateMac,
  validatePort,
} from './host-field.validators';

export function detectHostType(value: string): HostType | null {
  const input = removeProtocol(value.trim());

  if (validateIPv4(input)) return 'ipv4';
  if (validateIPv6(input)) return 'ipv6';
  if (validateMac(input)) return 'mac';
  if (validateDomain(input)) return 'domain';

  return null;
}

export function removeProtocol(value: string): string {
  return value.replace(PROTOCOL_REGEX, '');
}

export function hasProtocol(value: string): boolean {
  return PROTOCOL_REGEX.test(value);
}

export function ensureProtocol(value: string, protocol = DEFAULT_PROTOCOL): string {
  if (!value) return value;

  return hasProtocol(value) ? value : `${protocol}${value}`;
}

export function splitHostAndPort(value: string): {
  host: string;
  port?: number;
} {
  const input = removeProtocol(value.trim());

  // IPv6
  if (input.startsWith('[')) {
    const match = input.match(/^\[(.+)](?::(\d+))?$/);

    if (!match) {
      return { host: input };
    }

    const [, host, port] = match;

    return {
      host,
      port: port ? Number(port) : undefined,
    };
  }

  const lastColon = input.lastIndexOf(':');

  if (lastColon > -1 && input.indexOf(':') === lastColon) {
    const host = input.slice(0, lastColon);
    const port = input.slice(lastColon + 1);

    if (validatePort(port)) {
      return {
        host,
        port: Number(port),
      };
    }
  }

  return {
    host: input,
  };
}

export function joinHostAndPort(host: string, port?: number): string {
  if (!port) {
    return host;
  }

  if (validateIPv6(host)) {
    return `[${host}]:${port}`;
  }

  return `${host}:${port}`;
}

export function sanitizeInput(value: string): string {
  return value.trim().replace(/\s+/g, '');
}

export function normalizeHost(value: string): string {
  return sanitizeInput(removeProtocol(value)).toLowerCase();
}
