import { useCallback, useState } from 'react';
import { Alert, Pressable, ScrollView, Text } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { getMyChats, type Chat } from '../api';

export function ChatsScreen() {
  const navigation = useNavigation();
  const [chats, setChats] = useState<Chat[]>([]);

  useFocusEffect(
    useCallback(() => {
      getMyChats()
        .then(setChats)
        .catch(() => Alert.alert('Error', 'Could not load your chats.'));
    }, [])
  );

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="gap-3 p-5">
      {chats.map((chat) => (
        <Pressable
          key={chat.id}
          onPress={() => navigation.navigate('ChatRoom', { activityId: chat.id })}
          className="rounded-2xl border border-line bg-surface p-4 active:opacity-70"
        >
          <Text className="text-base font-semibold text-ink">{chat.title}</Text>
        </Pressable>
      ))}
      {chats.length === 0 && <Text className="text-center text-muted">Join an activity to start chatting.</Text>}
    </ScrollView>
  );
}
