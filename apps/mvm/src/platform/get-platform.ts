import platform from '@/platform';
import type { Platform } from './types';

export function getPlatform(): Platform {
  return platform;
}
