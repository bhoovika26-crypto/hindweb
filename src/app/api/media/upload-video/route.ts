import path from 'node:path';
import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { readCmsStore, writeCmsStore } from '@/lib/cms/store';
import { ensureMediaBucket, getSupabaseAdmin } from '@/lib/supabase/server';

const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/webm'];

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('video');
    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json({ error: 'Please select an MP4 or WebM video file.' }, { status: 400 });
    }
    if (!ALLOWED_VIDEO_TYPES.includes(file.type)) {
      return NextResponse.json({ error: 'Only MP4 and WebM videos are supported.' }, { status: 400 });
    }
    if (file.size > 50 * 1024 * 1024) {
      return NextResponse.json({ error: 'Video must be under 50 MB.' }, { status: 400 });
    }

    const sb = getSupabaseAdmin();
    if (!sb) {
      return NextResponse.json(
        { error: 'Supabase Storage is not configured. Add SUPABASE_SERVICE_ROLE_KEY in .env.local.' },
        { status: 500 }
      );
    }

    await ensureMediaBucket(sb, 'media');

    const ext = file.type === 'video/webm' ? '.webm' : '.mp4';
    const baseSlug =
      path
        .parse(file.name)
        .name.toLowerCase()
        .replace(/[^a-z0-9-_]+/g, '-')
        .slice(0, 40) || 'hero-video';
    const storagePath = `hero-videos/${baseSlug}-${Date.now()}${ext}`;
    const buf = Buffer.from(await file.arrayBuffer());

    const { error: upErr } = await sb.storage.from('media').upload(storagePath, buf, {
      contentType: file.type,
      upsert: false,
    });
    if (upErr) {
      throw new Error(`Supabase video upload failed: ${upErr.message}`);
    }

    const videoUrl = sb.storage.from('media').getPublicUrl(storagePath).data.publicUrl;

    const store = await readCmsStore();
    store.appearance.heroVideoUrl = videoUrl;
    await writeCmsStore(store);
    revalidatePath('/', 'layout');
    revalidatePath('/timber-suppliers-mysuru/');

    return NextResponse.json({ ok: true, videoUrl });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Video upload failed' },
      { status: 500 }
    );
  }
}
