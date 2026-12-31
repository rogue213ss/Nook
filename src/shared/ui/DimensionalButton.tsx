import { useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';

import { radii, shadows, spacing, useTheme } from '@/shared/theme';

import { AppText } from './AppText';

type DimensionalButtonVariant = 'emerald' | 'amethyst' | 'ember';

type DimensionalButtonProps = {
  label: string;
  onPress?: () => void;
  variant?: DimensionalButtonVariant;
  active?: boolean;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  accessibilityLabel?: string;
};

export function DimensionalButton({
  label,
  onPress,
  variant = 'emerald',
  active = false,
  disabled = false,
  loading = false,
  style,
  accessibilityLabel,
}: DimensionalButtonProps) {
  const { colors } = useTheme();
  const [pressScale] = useState(() => new Animated.Value(1));
  const [pressY] = useState(() => new Animated.Value(0));

  const isDisabled = disabled || loading;

  const palette =
    variant === 'amethyst'
      ? {
          bg: colors.amethystSoft,
          rim: active ? colors.accent : colors.borderAmethyst,
          text: colors.amethystText,
          bevel: 'rgba(213, 217, 208, 0.16)',
        }
      : variant === 'ember'
        ? {
            bg: colors.emberSoft,
            rim: active ? colors.accent : colors.borderEmber,
            text: colors.emberText,
            bevel: 'rgba(235, 200, 158, 0.22)',
          }
        : {
            bg: colors.accentSoft,
            rim: active ? colors.accent : colors.borderAccent,
            text: colors.accentText,
            bevel: 'rgba(181, 213, 138, 0.26)',
          };

  const animateTo = (scale: number, y: number) => {
    Animated.parallel([
      Animated.spring(pressScale, {
        toValue: scale,
        stiffness: 360,
        damping: 26,
        useNativeDriver: true,
      }),
      Animated.spring(pressY, {
        toValue: y,
        stiffness: 360,
        damping: 26,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <Animated.View
      style={[
        styles.wrapper,
        shadows.button,
        { transform: [{ translateY: pressY }, { scale: pressScale }] },
        isDisabled && styles.disabled,
        style,
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ disabled: isDisabled, busy: loading, selected: active }}
        disabled={isDisabled}
        onPress={onPress}
        onPressIn={() => animateTo(0.965, 2)}
        onPressOut={() => animateTo(1, 0)}
        style={[
          styles.button,
          {
            backgroundColor: palette.bg,
            borderColor: palette.rim,
          },
        ]}
      >
        {/* Top inner bevel highlight */}
        <View pointerEvents="none" style={[styles.topBevel, { backgroundColor: palette.bevel }]} />
        {/* Bottom inner recessed lip */}
        <View pointerEvents="none" style={styles.bottomShadow} />
        {loading ? (
          <ActivityIndicator size="small" color={palette.text} />
        ) : (
          <AppText variant="label" style={{ color: palette.text, textTransform: 'uppercase' }}>
            {label}
          </AppText>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: radii.sm,
  },
  button: {
    minHeight: 44,
    paddingHorizontal: spacing.md,
    borderRadius: radii.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  topBevel: {
    position: 'absolute',
    top: 0,
    left: 1,
    right: 1,
    height: 1,
  },
  bottomShadow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: 'rgba(0, 0, 0, 0.34)',
  },
  disabled: {
    opacity: 0.45,
  },
});
