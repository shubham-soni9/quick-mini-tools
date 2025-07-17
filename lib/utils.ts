import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Converts a kebab-case string to Title Case with spaces
 * @param str - The string to convert (e.g., "area-volume")
 * @returns The title case string with spaces (e.g., "Area Volume")
 */
export function toTitleCase(str: string): string {
  return str
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}
