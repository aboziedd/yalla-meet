import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import type { RootScreenProps } from '@/app/navigation/types';
import { AppButton } from '@/components/ui/AppButton';
import { Input } from '@/components/ui/Input';
import { validateLogin } from '@/utils/validation';
import { logIn } from '../api';

export function LoginScreen({ navigation }: RootScreenProps<'Login'>) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function onLogin() {
    let message = validateLogin(email, password);
    if (message === '') {
      try {
        message = await logIn(email.trim().toLowerCase(), password);
      } catch {
        message = 'Something went wrong. Please try again.';
      }
    }
    setError(message);
    if (message === '') {
      navigation.replace('Main', { screen: 'Explore' });
    }
  }

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="flex-grow justify-center gap-6 p-6">
      <View className="gap-2">
        <Text className="text-4xl font-bold text-primary">Yalla Meet</Text>
        <Text className="text-base text-muted">Log in to find people to go out with.</Text>
      </View>

      <View className="gap-4">
        <Input
          label="Email"
          placeholder="you@bue.edu.eg"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <Input label="Password" placeholder="Your password" secureTextEntry value={password} onChangeText={setPassword} />
      </View>

      {error !== '' && <Text className="text-sm text-danger">{error}</Text>}

      <AppButton label="Log in" onPress={onLogin} />

      <Pressable onPress={() => navigation.navigate('SignUp')} className="items-center py-2">
        <Text className="text-sm text-muted">
          Don&apos;t have an account? <Text className="font-semibold text-primary">Sign up</Text>
        </Text>
      </Pressable>
    </ScrollView>
  );
}
