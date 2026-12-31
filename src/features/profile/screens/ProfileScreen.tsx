import { useRouter } from 'expo-router';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, DimensionalButton, EmptyState, Screen } from '@/shared/ui';

export function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <Screen bottomPadding={insets.bottom + 24}>
      <AppText variant="eyebrow" tone="mutedIndigo">
        ABYSSAL GARDEN • PROFILE
      </AppText>
      <AppText accessibilityRole="header" variant="title">
        Sanctuary
      </AppText>
      <EmptyState
        tone="indigo"
        title="Sanctuary awaits"
        message="Authentication, age eligibility, and user profiles are not implemented yet."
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
