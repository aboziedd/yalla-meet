import { useCallback, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Chip } from '@/components/ui/Chip';
import { distanceKm, getMyLocation } from '@/services/location';
import { colors } from '@/theme/tokens';
import { getActivities } from '../api';
import { ActivityCard } from '../components/ActivityCard';
import { CATEGORIES } from '../data';
import type { Activity } from '../types';

export function ExploreScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [activities, setActivities] = useState<Activity[]>([]);
  const [category, setCategory] = useState('All');
  const [locationOff, setLocationOff] = useState(false);

  async function loadActivities() {
    try {
      const list = await getActivities();
      const me = await getMyLocation().catch(() => null);

      if (me === null) {
        setLocationOff(true);
      } else {
        setLocationOff(false);
        list.sort((a, b) => {
          const distA = a.lat === null || a.lng === null ? 9999 : distanceKm(me.lat, me.lng, a.lat, a.lng);
          const distB = b.lat === null || b.lng === null ? 9999 : distanceKm(me.lat, me.lng, b.lat, b.lng);
          return distA - distB;
        });
      }

      setActivities(list);
    } catch {
      Alert.alert('Error', 'Could not load activities. Please try again.');
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadActivities();
    }, [])
  );

  const shown = category === 'All' ? activities : activities.filter((a) => a.category === category);

  return (
    <View className="flex-1 bg-background" style={{ paddingTop: insets.top }}>
      <ScrollView contentContainerClassName="gap-4 pb-28 pt-4">
        <View className="gap-1 px-5">
          <Text className="text-3xl font-bold text-ink">Explore</Text>
          <Text className="text-base text-muted">Nearest activities first</Text>
          {locationOff && <Text className="text-sm text-danger">Location is off, showing all activities.</Text>}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2 px-5">
          {['All', ...CATEGORIES].map((c) => (
            <Chip key={c} label={c} selected={category === c} onPress={() => setCategory(c)} />
          ))}
        </ScrollView>

        <View className="gap-3 px-5">
          {shown.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              onPress={() => navigation.navigate('ActivityDetails', { activityId: activity.id })}
            />
          ))}
          {shown.length === 0 && <Text className="text-center text-muted">No activities in this category yet.</Text>}
        </View>
      </ScrollView>

      <Pressable
        onPress={() => navigation.navigate('CreateActivity')}
        className="absolute bottom-6 right-5 h-14 w-14 items-center justify-center rounded-full bg-primary active:opacity-70"
      >
        <Ionicons name="add" size={30} color={colors.background} />
      </Pressable>
    </View>
  );
}
