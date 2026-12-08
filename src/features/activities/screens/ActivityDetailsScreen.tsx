import { useCallback, useState } from 'react';
import { Alert, Linking, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import type { RootScreenProps } from '@/app/navigation/types';
import { AppButton } from '@/components/ui/AppButton';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { CURRENT_USER } from '@/services/db';
import { colors } from '@/theme/tokens';
import { getActivity, getMembers, getMyRequest, requestToJoin } from '../api';
import { CATEGORY_ICONS } from '../data';
import type { Activity, IconName } from '../types';

function InfoRow({ icon, text }: { icon: IconName; text: string }) {
  return (
    <View className="flex-row items-center gap-3">
      <Ionicons name={icon} size={20} color={colors.muted} />
      <Text className="text-base text-ink">{text}</Text>
    </View>
  );
}

export function ActivityDetailsScreen({ route, navigation }: RootScreenProps<'ActivityDetails'>) {
  const { activityId } = route.params;
  const [activity, setActivity] = useState<Activity | null>(null);
  const [members, setMembers] = useState<string[]>([]);
  const [status, setStatus] = useState('none');

  async function loadDetails() {
    try {
      const found = await getActivity(activityId);
      if (found === null) return;
      setActivity(found);
      setMembers(await getMembers(found));
      const myRequest = await getMyRequest(activityId);
      if (found.host === CURRENT_USER) setStatus('host');
      else setStatus(myRequest ? myRequest.status : 'none');
    } catch {
      Alert.alert('Error', 'Could not load this activity.');
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadDetails();
    }, [])
  );

  async function onJoin() {
    if (activity !== null && members.length >= activity.maxPeople) {
      Alert.alert('Full', 'This activity has no spots left.');
      return;
    }
    try {
      await requestToJoin(activityId);
      setStatus('pending');
    } catch {
      Alert.alert('Error', 'Could not send your request. Please try again.');
    }
  }

  function confirmGoogleMaps() {
    if (activity === null) return;
    Alert.alert('Open Google Maps', `Open "${activity.venue}" in Google Maps?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Open', onPress: openGoogleMaps },
    ]);
  }

  async function openGoogleMaps() {
    if (activity === null) return;
    const place = activity.lat !== null && activity.lng !== null ? `${activity.lat},${activity.lng}` : activity.venue;
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert('Error', 'Could not open Google Maps.');
    }
  }

  if (activity === null) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <Text className="text-muted">Loading…</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <ScrollView contentContainerClassName="gap-4 p-5">
        <View className="items-center gap-3 py-4">
          <View className="h-20 w-20 items-center justify-center rounded-3xl bg-raised">
            <Ionicons name={CATEGORY_ICONS[activity.category]} size={38} color={colors.primary} />
          </View>
          <Text className="text-center text-2xl font-bold text-ink">{activity.title}</Text>
        </View>

        <Card className="gap-3">
          <InfoRow icon="time-outline" text={activity.time} />
          <InfoRow icon="location-outline" text={activity.venue} />
          <InfoRow icon="people-outline" text={activity.whoCanJoin} />
        </Card>

        <AppButton label="Open in Google Maps" variant="secondary" onPress={confirmGoogleMaps} />

        {activity.description !== '' && (
          <Card className="gap-2">
            <Text className="text-sm font-semibold uppercase text-muted">About</Text>
            <Text className="text-base leading-6 text-ink">{activity.description}</Text>
          </Card>
        )}

        <Card className="gap-3">
          <Text className="text-sm font-semibold uppercase text-muted">
            Going · {members.length}/{activity.maxPeople}
          </Text>
          {members.map((member) => (
            <View key={member} className="flex-row items-center gap-3">
              <Avatar name={member} />
              <Text className="text-base text-ink">{member}</Text>
              {member === activity.host && <Text className="text-xs text-primary">Host</Text>}
            </View>
          ))}
        </Card>
      </ScrollView>

      <View className="gap-2 border-t border-line bg-surface p-5 pb-8">
        {status === 'none' && <AppButton label="Request to join" onPress={onJoin} />}
        {status === 'pending' && <Text className="text-center text-muted">Request sent. Waiting for the host.</Text>}
        {status === 'rejected' && <Text className="text-center text-danger">Your request was rejected.</Text>}
        {(status === 'accepted' || status === 'host') && (
          <AppButton label="Open group chat" onPress={() => navigation.navigate('ChatRoom', { activityId })} />
        )}
      </View>
    </View>
  );
}
