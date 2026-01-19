'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token && pathname !== '/admin/login') {
      router.push('/admin/login');
    }
  }, [pathname, router]);

  // Allow login page to render without layout checks
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <div className="flex">
      {/* Sidebar can be added here */}
      <aside className="w-64 bg-gray-900 text-white p-4">
        <nav>
          <ul>
            <li><a href="/admin/dashboard">Dashboard</a></li>
            {/* Add more links later */}
          </ul>
        </nav>
      </aside>
      <main className="flex-1 p-8 bg-gray-800 text-white min-h-screen">
        {children}
      </main>
    </div>
  );
}
