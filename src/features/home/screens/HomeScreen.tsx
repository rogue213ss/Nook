import { StyleSheet, Text, useColorScheme } from 'react-native';

import { colors } from '@/shared/theme';
import { Screen } from '@/shared/ui/Screen';

export function HomeScreen() {
  const theme = useColorScheme() === 'dark' ? colors.dark : colors.light;

  return (
    <Screen>
      <Text accessibilityRole="header" style={[styles.title, { color: theme.text }]}>
        Friend App
      </Text>
      <Text style={{ color: theme.muted }}>
        Project foundation. No features are implemented yet.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: '700' },
});
