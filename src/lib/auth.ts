import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { cookies } from 'next/headers';

const DATA_DIR = path.join(process.cwd(), '.data');
const AUTH_PATH = path.join(DATA_DIR, 'admin-auth.json');
const SESSION_COOKIE = 'hindustan_admin_session';

interface AdminAuthRecord {
  email: string;
  fullName: string;
  role: 'super_admin' | 'editor';
  passwordHash: string;
  salt: string;
  sessionSecret: string;
  createdAt: string;
}

function readAuthRecord(): AdminAuthRecord | null {
  try {
    if (!fs.existsSync(AUTH_PATH)) return null;
    return JSON.parse(fs.readFileSync(AUTH_PATH, 'utf8')) as AdminAuthRecord;
  } catch {
    return null;
  }
}

export function isAdminInitialized(): boolean {
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) return true;
  return readAuthRecord() !== null;
}

export function hashPassword(password: string, salt?: string): { hash: string; salt: string } {
  const useSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, useSalt, 64).toString('hex');
  return { hash: derived, salt: useSalt };
}

export function createInitialAdmin(email: string, password: string, fullName: string): void {
  if (isAdminInitialized()) {
    throw new Error('Administrator account already initialized. Public registration is disabled.');
  }
  const { hash, salt } = hashPassword(password);
  const record: AdminAuthRecord = {
    email: email.trim().toLowerCase(),
    fullName: fullName.trim() || 'Administrator',
    role: 'super_admin',
    passwordHash: hash,
    salt,
    sessionSecret: crypto.randomBytes(32).toString('hex'),
    createdAt: new Date().toISOString(),
  };
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(AUTH_PATH, JSON.stringify(record, null, 2), 'utf8');
}

function getSecret(): string {
  const rec = readAuthRecord();
  return process.env.ADMIN_SESSION_SECRET || rec?.sessionSecret || 'hindustan-local-fallback-secret-key';
}

export function verifyAdminCredentials(email: string, password: string): { valid: boolean; email: string; fullName: string; role: string } {
  const normalized = email.trim().toLowerCase();

  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    const valid = normalized === process.env.ADMIN_EMAIL.trim().toLowerCase() && password === process.env.ADMIN_PASSWORD;
    return { valid, email: normalized, fullName: 'Administrator', role: 'super_admin' };
  }

  const rec = readAuthRecord();
  if (!rec) return { valid: false, email: '', fullName: '', role: '' };

  if (rec.email !== normalized) return { valid: false, email: '', fullName: '', role: '' };
  const { hash } = hashPassword(password, rec.salt);
  const valid = crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(rec.passwordHash, 'hex'));
  return { valid, email: rec.email, fullName: rec.fullName, role: rec.role };
}

export function updateAdminPassword(currentPassword: string, newPassword: string): boolean {
  const rec = readAuthRecord();
  if (!rec) return false;
  const check = verifyAdminCredentials(rec.email, currentPassword);
  if (!check.valid) return false;
  const { hash, salt } = hashPassword(newPassword);
  rec.passwordHash = hash;
  rec.salt = salt;
  rec.sessionSecret = crypto.randomBytes(32).toString('hex');
  fs.writeFileSync(AUTH_PATH, JSON.stringify(rec, null, 2), 'utf8');
  return true;
}

export function signSessionToken(payload: { email: string; fullName: string; role: string; exp: number }): string {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(data).digest('base64url');
  return `${data}.${sig}`;
}

export function verifySessionToken(token: string | undefined): { email: string; fullName: string; role: string } | null {
  if (!token || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  const expectedSig = crypto.createHmac('sha256', getSecret()).update(data).digest('base64url');
  if (sig.length !== expectedSig.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8')) as {
      email: string;
      fullName: string;
      role: string;
      exp: number;
    };
    if (Date.now() > parsed.exp) return null;
    return { email: parsed.email, fullName: parsed.fullName, role: parsed.role };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<{ email: string; fullName: string; role: string } | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}

export { SESSION_COOKIE };
