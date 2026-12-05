import { clsx, type ClassValue } from 'clsx'

export function cx(...parts: ClassValue[]): string {
  return clsx(...parts)
}
