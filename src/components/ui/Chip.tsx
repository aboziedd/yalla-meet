import { Pressable, Text } from 'react-native';

type Props = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

export function Chip({ label, selected = false, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      className={`rounded-full border px-4 py-2 ${selected ? 'border-primary bg-primary' : 'border-line bg-surface'}`}
    >
      <Text className={`text-sm font-medium ${selected ? 'text-on-primary' : 'text-ink'}`}>{label}</Text>
    </Pressable>
  );
}
