import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export function getPageTitle(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);

  // Handle /dashboard specially
  if (pathname === '/dashboard') return 'Dashboard';

  if (segments.length === 0) return '';
  
  const lastSegment = segments[segments.length - 1];
  
  // If the path is something like /dashboard/settings, it will correctly pick 'settings'
  if (lastSegment === 'dashboard' && segments.length > 1) {
    const pageSegment = segments[segments.length - 1];
     return pageSegment
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
  
  if (lastSegment === 'admin') return 'Dashboard';


  return lastSegment
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
