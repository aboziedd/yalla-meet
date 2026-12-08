import { useCallback, useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { AppButton } from '@/components/ui/AppButton';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { getProfile, type Profile } from '../api';

export function ProfileScreen() {
  const navigation = useNavigation();
  const [profile, setProfile] = useState<Profile | null>(null);

  useFocusEffect(
    useCallback(() => {
      getProfile()
        .then(setProfile)
        .catch(() => Alert.alert('Error', 'Could not load your profile.'));
    }, [])
  );

  if (profile === null) {
    return <View className="flex-1 bg-background" />;
  }

  const interests = profile.interests.split(',').map((i) => i.trim()).filter((i) => i !== '');

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="gap-4 p-5">
      <View className="items-center gap-2 py-4">
        <Avatar name={profile.name} large />
        <Text className="text-2xl font-bold text-ink">{profile.name}</Text>
        <Text className="text-sm text-muted">British University in Egypt</Text>
      </View>

      <Card className="gap-2">
        <Text className="text-sm font-semibold uppercase text-muted">About me</Text>
        <Text className="text-base leading-6 text-ink">{profile.bio}</Text>
      </Card>

      <Card className="gap-3">
        <Text className="text-sm font-semibold uppercase text-muted">Interests</Text>
        <View className="flex-row flex-wrap gap-2">
          {interests.map((interest) => (
            <Chip key={interest} label={interest} />
          ))}
        </View>
      </Card>

      <AppButton label="Edit profile" variant="secondary" onPress={() => navigation.navigate('EditProfile')} />
      <AppButton
        label="Log out"
        variant="secondary"
        onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Login' }] })}
      />
    </ScrollView>
  );
}
