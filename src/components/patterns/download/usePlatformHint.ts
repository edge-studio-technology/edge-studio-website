import { useSyncExternalStore } from 'react';
import type { PlatformId } from '../../../constants/landing';

// Read-only guess of the visitor's computer. The server snapshot is null, so the
// static HTML and hydration show no mark; the client fills it in afterwards.
// Nothing is stored or sent, and no download starts.
export function detectPlatform(
  userAgent: string,
  platform: string,
): PlatformId | null {
  if (/Windows/i.test(userAgent)) return 'windows';
  if (/iPhone|iPad|iPod/i.test(userAgent)) return null;
  if (/Macintosh|Mac OS X/i.test(userAgent)) return 'mac';
  if (
    /Linux/i.test(userAgent) &&
    /armv7l|aarch64/i.test(`${userAgent} ${platform}`)
  )
    return 'pi';
  return null;
}

const subscribe = () => () => {};
const getSnapshot = () =>
  detectPlatform(navigator.userAgent, navigator.platform ?? '');
const getServerSnapshot = () => null;

export function usePlatformHint() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
