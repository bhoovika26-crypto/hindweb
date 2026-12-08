import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  createInitialAdmin,
  getAdminSession,
  isAdminInitialized,
  SESSION_COOKIE,
  signSessionToken,
  updateAdminPassword,
  verifyAdminCredentials,
} from '@/lib/auth';

const loginSchema = z.object({
  action: z.enum(['login', 'setup']).default('login'),
  email: z.string().email(),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  fullName: z.string().optional(),
});

export async function GET() {
  const session = await getAdminSession();
  return NextResponse.json({
    initialized: isAdminInitialized(),
    authenticated: Boolean(session),
    user: session,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid credentials format' }, { status: 400 });
    }

    const { action, email, password, fullName } = parsed.data;

    if (action === 'setup') {
      if (isAdminInitialized()) {
        return NextResponse.json({ error: 'Admin account already exists. Public registration is disabled.' }, { status: 403 });
      }
      createInitialAdmin(email, password, fullName || 'Administrator');
      const token = signSessionToken({
        email: email.trim().toLowerCase(),
        fullName: fullName || 'Administrator',
        role: 'super_admin',
        exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
      });
      const res = NextResponse.json({ ok: true, user: { email, fullName: fullName || 'Administrator', role: 'super_admin' } });
      res.cookies.set(SESSION_COOKIE, token, {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7,
      });
      return res;
    }

    const check = verifyAdminCredentials(email, password);
    if (!check.valid) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const token = signSessionToken({
      email: check.email,
      fullName: check.fullName,
      role: check.role,
      exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
    });
    const res = NextResponse.json({ ok: true, user: { email: check.email, fullName: check.fullName, role: check.role } });
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Authentication failed' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const currentPassword = String(body.currentPassword || '');
  const newPassword = String(body.newPassword || '');
  if (newPassword.length < 8) {
    return NextResponse.json({ error: 'New password must be at least 8 characters' }, { status: 400 });
  }
  const ok = updateAdminPassword(currentPassword, newPassword);
  if (!ok) {
    return NextResponse.json({ error: 'Current password is incorrect' }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SESSION_COOKIE);
  return res;
}
