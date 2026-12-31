import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { type Edge, SafeAreaView } from 'react-native-safe-area-context';

import { spacing, useTheme } from '@/shared/theme';

type ScreenProps = PropsWithChildren<{
  centered?: boolean;
  scrollable?: boolean;
  bottomSafeArea?: boolean;
  bottomPadding?: number;
}>;

export function Screen({
  children,
  centered = false,
  scrollable = false,
  bottomSafeArea = false,
  bottomPadding = spacing.lg,
}: ScreenProps) {
  const { colors } = useTheme();
  const edges: Edge[] = bottomSafeArea
    ? ['top', 'left', 'right', 'bottom']
    : ['top', 'left', 'right'];

  return (
    <SafeAreaView edges={edges} style={[styles.safeArea, { backgroundColor: colors.background }]}>
      {scrollable ? (
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: bottomPadding },
            centered && styles.centered,
          ]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View
          style={[styles.content, { paddingBottom: bottomPadding }, centered && styles.centered]}
        >
          {children}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { flex: 1, paddingHorizontal: spacing.lg, paddingTop: spacing.md, gap: spacing.md },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    gap: spacing.md,
  },
  centered: { justifyContent: 'center' },
});
