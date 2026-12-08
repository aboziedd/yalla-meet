import { useCallback, useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { AppButton } from '@/components/ui/AppButton';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { getHostedActivities, getJoinedActivities, getPendingRequests, setRequestStatus } from '../api';
import { ActivityCard } from '../components/ActivityCard';
import type { Activity, JoinRequest } from '../types';

export function MyActivitiesScreen() {
  const navigation = useNavigation();
  const [tab, setTab] = useState('Joined');
  const [joined, setJoined] = useState<Activity[]>([]);
  const [hosted, setHosted] = useState<Activity[]>([]);
  const [requests, setRequests] = useState<(JoinRequest & { title: string })[]>([]);

  async function loadData() {
    try {
      setJoined(await getJoinedActivities());
      setHosted(await getHostedActivities());
      setRequests(await getPendingRequests());
    } catch {
      Alert.alert('Error', 'Could not load your activities.');
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  async function answerRequest(requestId: number, status: 'accepted' | 'rejected') {
    try {
      await setRequestStatus(requestId, status);
      loadData();
    } catch {
      Alert.alert('Error', 'Could not update the request.');
    }
  }

  const list = tab === 'Joined' ? joined : hosted;

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="gap-3 p-5">
      <View className="flex-row gap-2 pb-2">
        <Chip label="Joined" selected={tab === 'Joined'} onPress={() => setTab('Joined')} />
        <Chip label="Hosting" selected={tab === 'Hosting'} onPress={() => setTab('Hosting')} />
      </View>

      {tab === 'Hosting' &&
        requests.map((r) => (
          <Card key={r.id} className="gap-3">
            <Text className="text-base text-ink">
              {r.userName} wants to join {r.title}
            </Text>
            <View className="flex-row gap-2">
              <View className="flex-1">
                <AppButton label="Accept" onPress={() => answerRequest(r.id, 'accepted')} />
              </View>
              <View className="flex-1">
                <AppButton label="Reject" variant="secondary" onPress={() => answerRequest(r.id, 'rejected')} />
              </View>
            </View>
          </Card>
        ))}

      {list.map((activity) => (
        <ActivityCard
          key={activity.id}
          activity={activity}
          onPress={() => navigation.navigate('ActivityDetails', { activityId: activity.id })}
        />
      ))}

      {list.length === 0 && <Text className="text-center text-muted">Nothing here yet.</Text>}
    </ScrollView>
  );
}
