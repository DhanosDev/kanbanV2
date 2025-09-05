import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Utility function para combinar clases de Tailwind de forma inteligente
 * - clsx: maneja conditional classes
 * - twMerge: resuelve conflictos entre clases de Tailwind
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}