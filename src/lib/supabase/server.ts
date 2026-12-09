import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let cachedAdminClient: SupabaseClient | null = null;

export function isSupabaseStorageConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

export function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;

  if (!cachedAdminClient) {
    cachedAdminClient = createClient(url, serviceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });
  }
  return cachedAdminClient;
}

export async function ensureMediaBucket(sb: SupabaseClient, bucketName = 'media'): Promise<void> {
  const { data: buckets } = await sb.storage.listBuckets();
  const exists = buckets?.some((b) => b.name === bucketName);
  const allowedMimeTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/avif',
    'application/pdf',
    'application/json',
    'video/mp4',
    'video/webm',
  ];
  if (!exists) {
    const { error } = await sb.storage.createBucket(bucketName, {
      public: true,
      fileSizeLimit: 50 * 1024 * 1024,
      allowedMimeTypes,
    });
    if (error && !error.message.toLowerCase().includes('already exists')) {
      throw error;
    }
  } else {
    await sb.storage.updateBucket(bucketName, {
      public: true,
      fileSizeLimit: 50 * 1024 * 1024,
      allowedMimeTypes,
    });
  }
}
