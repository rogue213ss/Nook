import { useRouter } from 'expo-router';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, DimensionalButton, EmptyState, Screen } from '@/shared/ui';

export function GamingScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <Screen bottomPadding={insets.bottom + 24}>
      <AppText variant="eyebrow" tone="muted">
        ABYSSAL GARDEN • GAMING
      </AppText>
      <AppText accessibilityRole="header" variant="title">
        Summons
      </AppText>
      <EmptyState
        tone="emerald"
        title="No open gatherings"
        message="No gaming summons yet. Gaming lobbies and matchmaking are not implemented."
      />
      <DimensionalButton
        label="Return to Discover"
        variant="emerald"
        onPress={() => router.navigate('/(tabs)/discover')}
        style={styles.btn}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  btn: { marginTop: 4 },
});
