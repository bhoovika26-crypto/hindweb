const SITE_STORAGE_URL = 'https://manrgtqcjxjozliwfqve.supabase.co';
const storageUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/+$/, '') || SITE_STORAGE_URL;

export function getPublicMediaUrl(source: string): string {
  if (source.startsWith('/media/')) {
    return `${storageUrl}/storage/v1/object/public/media/site/${source.slice('/media/'.length)}`;
  }
  if (source.startsWith('/brand/')) {
    return `${storageUrl}/storage/v1/object/public/media${source}`;
  }
  // Keep exact URLs saved by the Media Library and links from other sources.
  return source;
}
