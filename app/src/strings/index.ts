// Entity. t(key) — the text for a key; the one place a language would be chosen (D-006).
import { en, type StringKey } from './en';

export type { StringKey };

export function t(key: StringKey): string {
  return en[key];
}
