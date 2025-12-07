
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export function getPageTitle(pathname: string): string {
  if (!pathname) return "Dashboard";

  if (pathname === '/dashboard') return 'Dashboard';
  if (pathname === '/admin') return 'Dashboard';

  const segments = pathname.split('/').filter(Boolean);
  
  if (segments.length === 0) return '';
  
  // Use the last segment as the title
  const lastSegment = segments[segments.length - 1];

  return lastSegment
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
