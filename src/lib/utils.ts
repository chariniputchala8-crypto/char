
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export function getPageTitle(pathname: string): string {
  if (!pathname) return "Dashboard";
  
  const studentDashboard = '/dashboard';
  const adminDashboard = '/admin';

  if (pathname === studentDashboard || pathname === adminDashboard) return 'Dashboard';

  // Take the last part of the path
  const title = pathname.substring(pathname.lastIndexOf('/') + 1);

  // Capitalize and replace hyphens
  return title
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
