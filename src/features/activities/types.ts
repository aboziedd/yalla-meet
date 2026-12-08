import { Ionicons } from '@expo/vector-icons';

export type IconName = keyof typeof Ionicons.glyphMap;

export type Activity = {
  id: number;
  title: string;
  category: string;
  venue: string;
  time: string;
  maxPeople: number;
  whoCanJoin: string;
  description: string;
  host: string;
  lat: number | null;
  lng: number | null;
};

export type JoinRequest = {
  id: number;
  activityId: number;
  userName: string;
  status: string;
};
