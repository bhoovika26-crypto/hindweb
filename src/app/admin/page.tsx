import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth';
import { getMediaUsage, readCmsStore } from '@/lib/cms/store';
import { AdminDashboardClient } from '@/components/admin/AdminDashboardClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Dashboard | Hindustan Saw Mill & Wood Industries',
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login/');
  }

  const store = await readCmsStore();
  const usage = Object.fromEntries(store.media.map((m) => [m.id, getMediaUsage(store, m.id)]));

  return (
    <AdminDashboardClient
      initialStore={store}
      initialUsage={usage}
      adminUser={session}
    />
  );
}
