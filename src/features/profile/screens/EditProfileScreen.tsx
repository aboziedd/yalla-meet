import { useEffect, useState } from 'react';
import { Alert, ScrollView, Text } from 'react-native';
import type { RootScreenProps } from '@/app/navigation/types';
import { AppButton } from '@/components/ui/AppButton';
import { Input } from '@/components/ui/Input';
import { validateProfile } from '@/utils/validation';
import { getProfile, saveProfile } from '../api';

export function EditProfileScreen({ navigation }: RootScreenProps<'EditProfile'>) {
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [interests, setInterests] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    getProfile()
      .then((p) => {
        if (p) {
          setName(p.name);
          setBio(p.bio);
          setInterests(p.interests);
        }
      })
      .catch(() => Alert.alert('Error', 'Could not load your profile.'));
  }, []);

  async function onSave() {
    const message = validateProfile(name, bio);
    setError(message);
    if (message !== '') return;

    try {
      await saveProfile({ name, bio, interests });
      navigation.goBack();
    } catch {
      Alert.alert('Error', 'Could not save your profile.');
    }
  }

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="gap-5 p-5">
      <Input label="Name" value={name} onChangeText={setName} />
      <Input label="Bio" multiline value={bio} onChangeText={setBio} />
      <Input label="Interests (separate with commas)" value={interests} onChangeText={setInterests} />
      {error !== '' && <Text className="text-sm text-danger">{error}</Text>}
      <AppButton label="Save" onPress={onSave} />
    </ScrollView>
  );
}
