import { useRouter } from 'expo-router';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, DimensionalButton, EmptyState, Screen } from '@/shared/ui';

export function MessagesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <Screen bottomPadding={insets.bottom + 24}>
      <AppText variant="eyebrow" tone="mutedIndigo">
        ABYSSAL GARDEN • MESSAGES
      </AppText>
      <AppText accessibilityRole="header" variant="title">
        Whispers
      </AppText>
      <EmptyState
        tone="indigo"
        title="Quiet in the clearing"
        message="No whispers yet. Messaging, connections, and backend features are not implemented."
      />
      <DimensionalButton
        label="Return to Discover"
        variant="amethyst"
        onPress={() => router.navigate('/(tabs)/discover')}
        style={styles.btn}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  btn: { marginTop: 4 },
});
