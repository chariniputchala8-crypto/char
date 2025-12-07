
'use client';
import Link from 'next/link';
import { StudentSidebarNav } from './student-sidebar-nav';

export function StudentSidebar() {
  return (
    <aside className="hidden border-r bg-card md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-16 items-center border-b px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
             <svg
                className="w-8 h-8 text-primary"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            <span className="">CollegeCentral</span>
          </Link>
        </div>
        <div className="flex-1 overflow-auto py-2">
          <StudentSidebarNav />
        </div>
      </div>
    </aside>
  );
}
