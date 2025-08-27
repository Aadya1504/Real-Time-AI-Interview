import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDuration(startTime: Date, endTime?: Date): string {
  const end = endTime || new Date();
  const diff = end.getTime() - startTime.getTime();
  const minutes = Math.floor(diff / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function validateApiKeys(): { isValid: boolean; missing: string[] } {
  const missing: string[] = [];
  
  if (!process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY) {
    missing.push('VAPI_PUBLIC_KEY');
  }
  
  if (!process.env.OPENAI_API_KEY && !process.env.GEMINI_API_KEY) {
    missing.push('OPENAI_API_KEY or GEMINI_API_KEY');
  }
  
  return {
    isValid: missing.length === 0,
    missing
  };
}
