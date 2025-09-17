import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function sanitizeText(s: string) {
  try {
    // Normalize, remove replacement characters, control chars and other non-printable Unicode categories
    return s
      .normalize('NFKC')
      .replace(/\uFFFD/g, '')
      .replace(/\p{C}/gu, '') // remove other/unassigned/format/control chars
      .replace(/[\u0000-\u001F\u007F-\u009F]/g, '')
      .trim();
  } catch (e) {
    return s.replace(/\uFFFD/g, '').replace(/[\u0000-\u001F\u007F-\u009F]/g, '');
  }
}
