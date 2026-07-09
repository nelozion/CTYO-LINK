import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// Guarded for SSR (Next.js renders on the server first; window doesn't exist there)
export const isIframe = typeof window !== 'undefined' && window.self !== window.top;
