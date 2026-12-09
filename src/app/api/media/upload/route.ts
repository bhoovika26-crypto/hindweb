import fs from 'node:fs';
import path from 'node:path';
import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import sharp from 'sharp';
import { getAdminSession } from '@/lib/auth';
import { getMediaUsage, readCmsStore, writeCmsStore } from '@/lib/cms/store';
import {
  ensureMediaBucket,
  getSupabaseAdmin,
  isSupabaseStorageConfigured,
} from '@/lib/supabase/server';
import type { MediaAsset } from '@/lib/cms/types';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const store = await readCmsStore();
  const withUsage = store.media.map((m) => ({
    ...m,
    usage: getMediaUsage(store, m.id),
  }));
  return NextResponse.json({ media: withUsage });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const files = formData.getAll('files').filter((f): f is File => f instanceof File && f.size > 0);
    const replaceMediaId = formData.get('replaceMediaId')?.toString() || '';
    const category = formData.get('category')?.toString() || 'general';
    const titleInput = formData.get('title')?.toString() || '';
    const altInput = formData.get('altText')?.toString() || '';

    if (files.length === 0) {
      return NextResponse.json({ error: 'Please select at least one image file.' }, { status: 400 });
    }

    const sb = getSupabaseAdmin();
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && !sb) {
      return NextResponse.json(
        {
          error:
            'Supabase URL is set, but SUPABASE_SERVICE_ROLE_KEY is missing in .env.local. Add it to store images strictly in Supabase Storage.',
        },
        { status: 500 }
      );
    }

    if (sb) {
      await ensureMediaBucket(sb, 'media');
    }

    const store = await readCmsStore();
    const createdOrUpdated: MediaAsset[] = [];

    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        return NextResponse.json(
          { error: `Unsupported format: ${file.type}. Use JPEG, PNG, WebP, or AVIF.` },
          { status: 400 }
        );
      }
      if (file.size > 15 * 1024 * 1024) {
        return NextResponse.json({ error: `${file.name} exceeds the 15 MB limit.` }, { status: 400 });
      }

      const inputBuf = Buffer.from(await file.arrayBuffer());
      const baseSlug =
        path
          .parse(file.name)
          .name.toLowerCase()
          .replace(/[^a-z0-9-_]+/g, '-')
          .slice(0, 48) || 'photo';
      const outName = `${baseSlug}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.webp`;

      const { data: webpBuf, info } = await sharp(inputBuf)
        .rotate()
        .resize({ width: 2200, withoutEnlargement: true })
        .webp({ quality: 86 })
        .toBuffer({ resolveWithObject: true });

      let url = '';
      if (sb && isSupabaseStorageConfigured()) {
        const storagePath = `library/${outName}`;
        const { error: upErr } = await sb.storage.from('media').upload(storagePath, webpBuf, {
          contentType: 'image/webp',
          upsert: false,
        });
        if (upErr) {
          throw new Error(`Supabase Storage upload failed: ${upErr.message}`);
        }
        const { data: pub } = sb.storage.from('media').getPublicUrl(storagePath);
        url = pub.publicUrl;
      } else {
        const uploadDir = path.join(process.cwd(), '.data', 'uploads', 'library');
        fs.mkdirSync(uploadDir, { recursive: true });
        fs.writeFileSync(path.join(uploadDir, outName), webpBuf);
        url = `/api/media/file/library/${outName}`;
      }

      if (replaceMediaId && files.length === 1) {
        const idx = store.media.findIndex((m) => m.id === replaceMediaId);
        if (idx !== -1) {
          const prev = store.media[idx];
          const versions = prev.versions || [];
          versions.unshift({
            url: prev.url,
            replacedAt: new Date().toISOString(),
            note: `Replaced by ${file.name}`,
          });
          store.media[idx] = {
            ...prev,
            fileName: outName,
            url,
            width: info.width,
            height: info.height,
            sourceStatus: 'original',
            versions: versions.slice(0, 10),
          };
          createdOrUpdated.push(store.media[idx]);
          continue;
        }
      }

      const newAsset: MediaAsset = {
        id: `media-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        fileName: outName,
        url,
        title: titleInput || path.parse(file.name).name.replace(/[-_]+/g, ' '),
        description: '',
        caption: '',
        altText: altInput || path.parse(file.name).name.replace(/[-_]+/g, ' '),
        category,
        associatedTarget: '',
        aspectRatio: info.width === info.height ? '1:1' : info.width > info.height ? '16:9' : '3:4',
        focalPoint: '50% 50%',
        displayOrder: store.media.length + 1,
        sourceStatus: 'original',
        width: info.width,
        height: info.height,
        createdAt: new Date().toISOString(),
      };
      store.media.unshift(newAsset);
      createdOrUpdated.push(newAsset);
    }

    await writeCmsStore(store);
    revalidatePath('/', 'layout');

    return NextResponse.json({ ok: true, uploaded: createdOrUpdated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Upload failed' },
      { status: 500 }
    );
  }
}
