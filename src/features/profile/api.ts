import { dbPromise } from '@/services/db';

export type Profile = {
  name: string;
  bio: string;
  interests: string;
};

export async function getProfile() {
  const db = await dbPromise;
  return db.getFirstAsync<Profile>('SELECT name, bio, interests FROM profile WHERE id = 1');
}

export async function saveProfile(profile: Profile) {
  const db = await dbPromise;
  await db.runAsync(
    'UPDATE profile SET name = ?, bio = ?, interests = ? WHERE id = 1',
    profile.name,
    profile.bio,
    profile.interests
  );
}
