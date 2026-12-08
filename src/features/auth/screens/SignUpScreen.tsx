import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import type { RootScreenProps } from '@/app/navigation/types';
import { AppButton } from '@/components/ui/AppButton';
import { Input } from '@/components/ui/Input';
import { validateSignUp } from '@/utils/validation';
import { signUp } from '../api';

export function SignUpScreen({ navigation }: RootScreenProps<'SignUp'>) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  async function onSignUp() {
    let message = validateSignUp(name, email, phone, password, confirm);
    if (message === '') {
      try {
        message = await signUp(name.trim(), email.trim().toLowerCase(), phone, password);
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
        <Text className="text-3xl font-bold text-ink">Create account</Text>
        <Text className="text-base text-muted">Join Yalla Meet and start meeting people.</Text>
      </View>

      <View className="gap-4">
        <Input label="Full name" placeholder="Your name" value={name} onChangeText={setName} />
        <Input
          label="Email"
          placeholder="you@bue.edu.eg"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <Input label="Phone number" placeholder="01xxxxxxxxx" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
        <Input label="Password" placeholder="At least 8 characters" secureTextEntry value={password} onChangeText={setPassword} />
        <Input label="Confirm password" placeholder="Repeat your password" secureTextEntry value={confirm} onChangeText={setConfirm} />
      </View>

      {error !== '' && <Text className="text-sm text-danger">{error}</Text>}

      <AppButton label="Create account" onPress={onSignUp} />

      <Pressable onPress={() => navigation.goBack()} className="items-center py-2">
        <Text className="text-sm text-muted">
          Already have an account? <Text className="font-semibold text-primary">Log in</Text>
        </Text>
      </Pressable>
    </ScrollView>
  );
}
