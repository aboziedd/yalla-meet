import { useCallback, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import type { RootScreenProps } from '@/app/navigation/types';
import { CURRENT_USER } from '@/services/db';
import { colors } from '@/theme/tokens';
import { validateMessage } from '@/utils/validation';
import { getMessages, sendMessage, type Message } from '../api';

export function ChatRoomScreen({ route }: RootScreenProps<'ChatRoom'>) {
  const { activityId } = route.params;
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  async function loadMessages() {
    try {
      setMessages(await getMessages(activityId));
    } catch {
      Alert.alert('Error', 'Could not load messages.');
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadMessages();
    }, [])
  );

  async function onSend() {
    const message = validateMessage(text);
    setError(message);
    if (message !== '') return;

    try {
      await sendMessage(activityId, text.trim());
      setText('');
      loadMessages();
    } catch {
      Alert.alert('Error', 'Could not send the message.');
    }
  }

  return (
    <View className="flex-1 bg-background">
      <ScrollView contentContainerClassName="gap-3 p-5">
        {messages.map((m) => {
          const mine = m.sender === CURRENT_USER;
          return (
            <View key={m.id} className={`max-w-[80%] gap-1 ${mine ? 'self-end' : 'self-start'}`}>
              {!mine && <Text className="text-xs font-semibold text-primary">{m.sender}</Text>}
              <View className={`rounded-2xl px-4 py-3 ${mine ? 'bg-primary' : 'border border-line bg-surface'}`}>
                <Text className={`text-base ${mine ? 'text-on-primary' : 'text-ink'}`}>{m.text}</Text>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {error !== '' && <Text className="px-4 pb-1 text-sm text-danger">{error}</Text>}

      <View className="flex-row items-center gap-2 border-t border-line bg-surface p-3 pb-8">
        <TextInput
          placeholder="Message the group…"
          placeholderTextColor={colors.muted}
          value={text}
          onChangeText={setText}
          className="flex-1 rounded-2xl border border-line bg-background px-4 py-3 text-base text-ink"
        />
        <Pressable onPress={onSend} className="h-12 w-12 items-center justify-center rounded-full bg-primary">
          <Ionicons name="send" size={20} color={colors.background} />
        </Pressable>
      </View>
    </View>
  );
}
