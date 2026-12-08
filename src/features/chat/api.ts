import { CURRENT_USER, dbPromise } from '@/services/db';

export type Message = {
  id: number;
  activityId: number;
  sender: string;
  text: string;
};

export type Chat = {
  id: number;
  title: string;
};

export async function getMyChats() {
  const db = await dbPromise;
  return db.getAllAsync<Chat>(
    "SELECT id, title FROM activities WHERE host = ? OR id IN (SELECT activityId FROM requests WHERE userName = ? AND status = 'accepted')",
    CURRENT_USER,
    CURRENT_USER
  );
}

export async function getMessages(activityId: number) {
  const db = await dbPromise;
  return db.getAllAsync<Message>('SELECT * FROM messages WHERE activityId = ? ORDER BY id', activityId);
}

export async function sendMessage(activityId: number, text: string) {
  const db = await dbPromise;
  await db.runAsync(
    'INSERT INTO messages (activityId, sender, text) VALUES (?, ?, ?)',
    activityId,
    CURRENT_USER,
    text
  );
}
