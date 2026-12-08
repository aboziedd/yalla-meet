import { dbPromise } from '@/services/db';
import { hashPassword } from '@/utils/hash';

export async function signUp(name: string, email: string, phone: string, password: string) {
  const db = await dbPromise;
  const existing = await db.getFirstAsync('SELECT id FROM users WHERE email = ?', email);
  if (existing) return 'An account with this email already exists.';

  await db.runAsync(
    'INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)',
    name, email, phone, await hashPassword(password)
  );
  return '';
}

export async function logIn(email: string, password: string) {
  const db = await dbPromise;
  const user = await db.getFirstAsync<{ password: string }>('SELECT password FROM users WHERE email = ?', email);
  if (!user || user.password !== (await hashPassword(password))) return 'Wrong email or password.';
  return '';
}
