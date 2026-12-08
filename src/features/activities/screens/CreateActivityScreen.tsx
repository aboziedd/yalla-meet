import { useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import type { RootScreenProps } from '@/app/navigation/types';
import { AppButton } from '@/components/ui/AppButton';
import { Chip } from '@/components/ui/Chip';
import { Input } from '@/components/ui/Input';
import { findPlace } from '@/services/location';
import { validateActivity } from '@/utils/validation';
import { addActivity } from '../api';
import { CATEGORIES, WHO_CAN_JOIN } from '../data';

export function CreateActivityScreen({ navigation }: RootScreenProps<'CreateActivity'>) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [venue, setVenue] = useState('');
  const [time, setTime] = useState('');
  const [maxPeople, setMaxPeople] = useState('4');
  const [whoCanJoin, setWhoCanJoin] = useState('Anyone');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  async function onCreate() {
    const message = validateActivity(title, category, venue, time, maxPeople);
    setError(message);
    if (message !== '') return;

    try {
      const place = await findPlace(venue).catch(() => null);
      await addActivity({
        title,
        category,
        venue,
        time,
        maxPeople: Number(maxPeople),
        whoCanJoin,
        description,
        lat: place ? place.lat : null,
        lng: place ? place.lng : null,
      });
      Alert.alert('Done', 'Your activity was created.');
      navigation.goBack();
    } catch {
      Alert.alert('Error', 'Could not save the activity. Please try again.');
    }
  }

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="gap-5 p-5 pb-10">
      <Input label="Title" placeholder="e.g. Coffee after lectures" value={title} onChangeText={setTitle} />

      <View className="gap-2">
        <Text className="text-sm font-medium text-muted">Category</Text>
        <View className="flex-row flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Chip key={c} label={c} selected={category === c} onPress={() => setCategory(c)} />
          ))}
        </View>
      </View>

      <Input label="Public venue" placeholder="e.g. BUE Library, El Shorouk, Cairo" value={venue} onChangeText={setVenue} />
      <Input label="Date & time" placeholder="e.g. Today, 6:00 PM" value={time} onChangeText={setTime} />
      <Input label="Max people" placeholder="4" keyboardType="number-pad" value={maxPeople} onChangeText={setMaxPeople} />

      <View className="gap-2">
        <Text className="text-sm font-medium text-muted">Who can join?</Text>
        <View className="flex-row gap-2">
          {WHO_CAN_JOIN.map((w) => (
            <Chip key={w} label={w} selected={whoCanJoin === w} onPress={() => setWhoCanJoin(w)} />
          ))}
        </View>
      </View>

      <Input
        label="Description"
        placeholder="Anything people should know?"
        multiline
        value={description}
        onChangeText={setDescription}
      />

      {error !== '' && <Text className="text-sm text-danger">{error}</Text>}

      <AppButton label="Create activity" onPress={onCreate} />
    </ScrollView>
  );
}
