import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { spacing } from '@/shared/theme';
import { AppText, EmptyState, Screen } from '@/shared/ui';

export default function NotFoundScreen() {
  return (
    <Screen centered bottomSafeArea>
      <EmptyState
        title="Page not found"
        message="This route does not exist in the application foundation."
      />
      <Link href="/(tabs)/discover" style={styles.link}>
        <AppText variant="body" tone="accent">
          Back to Discover
        </AppText>
      </Link>
    </Screen>
  );
}

const styles = StyleSheet.create({
  link: { alignSelf: 'center', marginTop: spacing.sm },
});
