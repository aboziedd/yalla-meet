import * as Location from 'expo-location';

export async function getMyLocation() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') return null;

  const position = await Location.getCurrentPositionAsync({});
  return { lat: position.coords.latitude, lng: position.coords.longitude };
}

export async function findPlace(venue: string) {
  const results = await Location.geocodeAsync(venue);
  if (results.length === 0) return null;
  return { lat: results[0].latitude, lng: results[0].longitude };
}

export function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const dLat = lat2 - lat1;
  const dLng = (lng2 - lng1) * Math.cos((lat1 * Math.PI) / 180);
  return Math.sqrt(dLat * dLat + dLng * dLng) * 111;
}
