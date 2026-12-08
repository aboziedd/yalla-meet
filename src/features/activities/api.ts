import { CURRENT_USER, dbPromise } from '@/services/db';
import type { Activity, JoinRequest } from './types';

export async function getActivities() {
  const db = await dbPromise;
  return db.getAllAsync<Activity>('SELECT * FROM activities ORDER BY id DESC');
}

export async function getActivity(id: number) {
  const db = await dbPromise;
  return db.getFirstAsync<Activity>('SELECT * FROM activities WHERE id = ?', id);
}

export async function addActivity(activity: Omit<Activity, 'id' | 'host'>) {
  const db = await dbPromise;
  await db.runAsync(
    'INSERT INTO activities (title, category, venue, time, maxPeople, whoCanJoin, description, host, lat, lng) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    activity.title,
    activity.category,
    activity.venue,
    activity.time,
    activity.maxPeople,
    activity.whoCanJoin,
    activity.description,
    CURRENT_USER,
    activity.lat,
    activity.lng
  );
}

export async function getMembers(activity: Activity) {
  const db = await dbPromise;
  const rows = await db.getAllAsync<JoinRequest>(
    "SELECT * FROM requests WHERE activityId = ? AND status = 'accepted'",
    activity.id
  );
  return [activity.host, ...rows.map((r) => r.userName)];
}

export async function getMyRequest(activityId: number) {
  const db = await dbPromise;
  return db.getFirstAsync<JoinRequest>(
    'SELECT * FROM requests WHERE activityId = ? AND userName = ?',
    activityId,
    CURRENT_USER
  );
}

export async function requestToJoin(activityId: number) {
  const db = await dbPromise;
  await db.runAsync(
    "INSERT INTO requests (activityId, userName, status) VALUES (?, ?, 'pending')",
    activityId,
    CURRENT_USER
  );
}

export async function getJoinedActivities() {
  const db = await dbPromise;
  return db.getAllAsync<Activity>(
    "SELECT activities.* FROM activities JOIN requests ON requests.activityId = activities.id WHERE requests.userName = ? AND requests.status = 'accepted'",
    CURRENT_USER
  );
}

export async function getHostedActivities() {
  const db = await dbPromise;
  return db.getAllAsync<Activity>('SELECT * FROM activities WHERE host = ?', CURRENT_USER);
}

export async function getPendingRequests() {
  const db = await dbPromise;
  return db.getAllAsync<JoinRequest & { title: string }>(
    "SELECT requests.*, activities.title FROM requests JOIN activities ON activities.id = requests.activityId WHERE activities.host = ? AND requests.status = 'pending'",
    CURRENT_USER
  );
}

export async function setRequestStatus(requestId: number, status: 'accepted' | 'rejected') {
  const db = await dbPromise;
  await db.runAsync('UPDATE requests SET status = ? WHERE id = ?', status, requestId);
}
