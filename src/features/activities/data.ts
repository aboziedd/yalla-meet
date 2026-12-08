import type { IconName } from './types';

export const CATEGORIES = ['Food', 'Gaming', 'Sports', 'Study', 'Outings'];

export const WHO_CAN_JOIN = ['Anyone', 'Women only', 'Men only'];

export const CATEGORY_ICONS: Record<string, IconName> = {
  Food: 'cafe-outline',
  Gaming: 'game-controller-outline',
  Sports: 'tennisball-outline',
  Study: 'book-outline',
  Outings: 'walk-outline',
};

export const SEED_ACTIVITIES = [
  {
    title: 'Coffee after lectures',
    category: 'Food',
    venue: 'Campus Café',
    time: 'Today, 6:00 PM',
    maxPeople: 4,
    whoCanJoin: 'Anyone',
    description: 'Grabbing coffee after the 4 PM lecture. Come say hi.',
    host: 'Omar',
    lat: 30.1187,
    lng: 31.6046,
  },
  {
    title: 'Padel doubles',
    category: 'Sports',
    venue: 'Padel Courts, El Shorouk',
    time: 'Today, 8:30 PM',
    maxPeople: 4,
    whoCanJoin: 'Men only',
    description: 'Need one more player for a friendly match. All levels welcome.',
    host: 'Youssef',
    lat: 30.13,
    lng: 31.62,
  },
  {
    title: 'Revision for the mobile exam',
    category: 'Study',
    venue: 'BUE Library',
    time: 'Tomorrow, 11:00 AM',
    maxPeople: 6,
    whoCanJoin: 'Anyone',
    description: 'Going through the labs and past questions together.',
    host: 'Adam',
    lat: 30.1192,
    lng: 31.6058,
  },
  {
    title: 'Arcade night',
    category: 'Gaming',
    venue: 'Arcade Zone, Madinaty',
    time: 'Friday, 7:00 PM',
    maxPeople: 5,
    whoCanJoin: 'Anyone',
    description: 'Air hockey, racing games and bowling.',
    host: 'Hana',
    lat: 30.1,
    lng: 31.64,
  },
];
