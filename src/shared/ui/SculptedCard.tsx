import type { PropsWithChildren } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { radii, shadows, spacing, useTheme } from '@/shared/theme';

type SculptedCardProps = PropsWithChildren<{
  tone?: 'emerald' | 'indigo' | 'ember';
  style?: ViewStyle;
}>;

export function SculptedCard({ children, tone = 'emerald', style }: SculptedCardProps) {
  const { colors } = useTheme();

  const backgroundColor =
    tone === 'indigo'
      ? colors.surfaceIndigo
      : tone === 'ember'
        ? colors.surfaceEmber
        : colors.surface;

  const borderColor =
    tone === 'indigo'
      ? colors.borderAmethyst
      : tone === 'ember'
        ? colors.borderEmber
        : colors.border;

  return (
    <View style={[styles.card, shadows.card, { backgroundColor, borderColor }, style]}>
      {/* Inner top specular bevel */}
      <View
        pointerEvents="none"
        style={[styles.topBevel, { backgroundColor: colors.borderHighlight }]}
      />
      {/* Subtle engraved corner brackets */}
      <View
        pointerEvents="none"
        style={[styles.cornerTL, { borderColor: colors.borderAccent, opacity: 0.38 }]}
      />
      <View
        pointerEvents="none"
        style={[styles.cornerBR, { borderColor: colors.borderAccent, opacity: 0.38 }]}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.md,
    gap: spacing.sm,
    overflow: 'hidden',
  },
  topBevel: {
    position: 'absolute',
    top: 0,
    left: 12,
    right: 12,
    height: 1,
    opacity: 0.6,
  },
  cornerTL: {
    position: 'absolute',
    top: 7,
    left: 7,
    width: 10,
    height: 10,
    borderTopWidth: 1,
    borderLeftWidth: 1,
  },
  cornerBR: {
    position: 'absolute',
    bottom: 7,
    right: 7,
    width: 10,
    height: 10,
    borderBottomWidth: 1,
    borderRightWidth: 1,
  },
});
