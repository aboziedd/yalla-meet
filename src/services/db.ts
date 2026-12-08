import * as SQLite from 'expo-sqlite';
import { SEED_ACTIVITIES } from '@/features/activities/data';
import { hashPassword } from '@/utils/hash';

export const CURRENT_USER = 'Adam';

async function openDb() {
  const db = await SQLite.openDatabaseAsync('yalla.db');

  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS activities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      venue TEXT NOT NULL,
      time TEXT NOT NULL,
      maxPeople INTEGER NOT NULL,
      whoCanJoin TEXT NOT NULL,
      description TEXT NOT NULL,
      host TEXT NOT NULL,
      lat REAL,
      lng REAL
    );
    CREATE TABLE IF NOT EXISTS requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      activityId INTEGER NOT NULL,
      userName TEXT NOT NULL,
      status TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      activityId INTEGER NOT NULL,
      sender TEXT NOT NULL,
      text TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL,
      password TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS profile (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      bio TEXT NOT NULL,
      interests TEXT NOT NULL
    );
  `);

  const count = await db.getFirstAsync<{ total: number }>('SELECT COUNT(*) AS total FROM activities');
  if (count?.total === 0) {
    await addSeedData(db);
  }

  const users = await db.getFirstAsync<{ total: number }>('SELECT COUNT(*) AS total FROM users');
  if (users?.total === 0) {
    await db.runAsync(
      'INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)',
      'Adam Abozied', 'adam@bue.edu.eg', '01012345678', await hashPassword('password123')
    );
  }

  return db;
}

async function addSeedData(db: SQLite.SQLiteDatabase) {
  for (const a of SEED_ACTIVITIES) {
    await db.runAsync(
      'INSERT INTO activities (title, category, venue, time, maxPeople, whoCanJoin, description, host, lat, lng) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      a.title, a.category, a.venue, a.time, a.maxPeople, a.whoCanJoin, a.description, a.host, a.lat, a.lng
    );
  }

  await db.runAsync("INSERT INTO requests (activityId, userName, status) VALUES (3, 'Salma', 'accepted')");
  await db.runAsync("INSERT INTO requests (activityId, userName, status) VALUES (3, 'Mariam', 'pending')");
  await db.runAsync("INSERT INTO requests (activityId, userName, status) VALUES (4, 'Adam', 'accepted')");

  await db.runAsync("INSERT INTO messages (activityId, sender, text) VALUES (3, 'Salma', 'Hi everyone')");
  await db.runAsync("INSERT INTO messages (activityId, sender, text) VALUES (4, 'Hana', 'Meet at the entrance?')");

  await db.runAsync(
    "INSERT INTO profile (id, name, bio, interests) VALUES (1, 'Adam Abozied', 'Cyber security student. Always up for padel, coffee or a study session.', 'Padel, Coffee, Gaming')"
  );
}

export const dbPromise = openDb();
