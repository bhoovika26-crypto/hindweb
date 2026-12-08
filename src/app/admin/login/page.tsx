import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getAdminSession, isAdminInitialized } from '@/lib/auth';
import { AdminLoginClient } from '@/components/admin/AdminLoginClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Login | Hindustan Saw Mill & Wood Industries',
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect('/admin/');
  }

  return <AdminLoginClient initialized={isAdminInitialized()} />;
}
