import fs from 'node:fs';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminSession } from '@/lib/auth';
import { readCmsStore, writeCmsStore } from '@/lib/cms/store';
import { ensureMediaBucket, getSupabaseAdmin } from '@/lib/supabase/server';
import type { EnquiryItem, EnquiryStatus } from '@/lib/cms/types';

// Simple in-memory rate limiter (5 requests per minute per IP)
const rateMap = new Map<string, number[]>();

const enquirySchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name').max(120),
  mobile: z.string().min(7, 'Please enter a valid mobile number').max(25),
  email: z.string().email('Please enter a valid email address'),
  productCategory: z.string().min(2, 'Please select a product category'),
  specificProduct: z.string().max(150).optional().default(''),
  quantity: z.string().max(120).optional().default(''),
  deliveryLocation: z.string().min(2, 'Please enter your delivery location').max(180),
  message: z.string().max(2000).optional().default(''),
  website: z.string().max(0).optional(), // honeypot
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const store = await readCmsStore();
  return NextResponse.json({ enquiries: store.enquiries });
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
    const now = Date.now();
    const recent = (rateMap.get(ip) || []).filter((t) => now - t < 60_000);
    if (recent.length >= 6) {
      return NextResponse.json({ error: 'Too many enquiries submitted. Please wait a minute and try again.' }, { status: 429 });
    }
    recent.push(now);
    rateMap.set(ip, recent);

    const contentType = req.headers.get('content-type') || '';
    let fields: Record<string, string> = {};
    let attachmentUrl = '';
    let attachmentName = '';

    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      for (const [k, v] of formData.entries()) {
        if (typeof v === 'string') {
          fields[k] = v;
        }
      }
      const file = formData.get('attachment');
      if (file instanceof File && file.size > 0) {
        if (file.size > 5 * 1024 * 1024) {
          return NextResponse.json({ error: 'Attachment must be under 5 MB.' }, { status: 400 });
        }
        const allowed = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
        if (!allowed.includes(file.type)) {
          return NextResponse.json({ error: 'Attachment must be PDF, JPG, PNG, or WebP.' }, { status: 400 });
        }
        const safeExt = path.extname(file.name).replace(/[^a-zA-Z0-9.]/g, '') || '.bin';
        const storedName = `enq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}${safeExt}`;
        const buf = Buffer.from(await file.arrayBuffer());
        const sb = getSupabaseAdmin();
        if (sb) {
          await ensureMediaBucket(sb, 'media');
          const storagePath = `enquiries/${storedName}`;
          const { error: upErr } = await sb.storage.from('media').upload(storagePath, buf, {
            contentType: file.type,
            upsert: false,
          });
          if (upErr) throw new Error(`Attachment upload failed: ${upErr.message}`);
          attachmentUrl = sb.storage.from('media').getPublicUrl(storagePath).data.publicUrl;
        } else {
          const destDir = path.join(process.cwd(), '.data', 'uploads', 'enquiries');
          fs.mkdirSync(destDir, { recursive: true });
          fs.writeFileSync(path.join(destDir, storedName), buf);
          attachmentUrl = `/api/media/file/enquiries/${storedName}`;
        }
        attachmentName = file.name;
      }
    } else {
      fields = await req.json();
    }

    const parsed = enquirySchema.safeParse(fields);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Validation failed' }, { status: 400 });
    }

    const store = await readCmsStore();
    const item: EnquiryItem = {
      id: `enq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      fullName: parsed.data.fullName.trim(),
      mobile: parsed.data.mobile.trim(),
      email: parsed.data.email.trim(),
      productCategory: parsed.data.productCategory.trim(),
      specificProduct: parsed.data.specificProduct.trim(),
      quantity: parsed.data.quantity.trim(),
      deliveryLocation: parsed.data.deliveryLocation.trim(),
      message: parsed.data.message.trim(),
      attachmentUrl: attachmentUrl || undefined,
      attachmentName: attachmentName || undefined,
      status: 'New',
      internalNotes: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    store.enquiries.unshift(item);
    await writeCmsStore(store);

    return NextResponse.json({ ok: true, id: item.id, message: 'Thank you. Your enquiry has been received by our Mysuru team.' });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Unable to submit enquiry' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const id = String(body.id || '');
  const status = body.status as EnquiryStatus | undefined;
  const internalNotes = typeof body.internalNotes === 'string' ? body.internalNotes : undefined;

  const store = await readCmsStore();
  const idx = store.enquiries.findIndex((e) => e.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: 'Enquiry not found' }, { status: 404 });
  }

  if (status) store.enquiries[idx].status = status;
  if (internalNotes !== undefined) store.enquiries[idx].internalNotes = internalNotes;
  store.enquiries[idx].updatedAt = new Date().toISOString();
  await writeCmsStore(store);

  return NextResponse.json({ ok: true, enquiry: store.enquiries[idx] });
}
