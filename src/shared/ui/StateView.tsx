import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { spacing, useTheme } from '@/shared/theme';

import { AppText } from './AppText';
import { DimensionalButton } from './DimensionalButton';
import { SculptedCard } from './SculptedCard';

type LoadingStateProps = {
  message?: string;
};

export function LoadingState({ message = 'Quietly loading...' }: LoadingStateProps) {
  const { colors } = useTheme();

  return (
    <SculptedCard tone="emerald" style={styles.card}>
      <View accessibilityRole="progressbar" style={styles.inner}>
        <ActivityIndicator size="small" color={colors.accent} />
        <AppText variant="body" tone="muted" style={styles.centeredText}>
          {message}
        </AppText>
      </View>
    </SculptedCard>
  );
}

type ErrorStateProps = {
  title?: string;
  message: string;
  actionLabel?: string;
  onRetry?: () => void;
};

export function ErrorState({
  title = 'Something went wrong',
  message,
  actionLabel = 'Try again',
  onRetry,
}: ErrorStateProps) {
  return (
    <SculptedCard tone="indigo" style={styles.card}>
      <View accessibilityRole="alert" style={styles.inner}>
        <AppText variant="heading" tone="danger" style={styles.centeredText}>
          {title}
        </AppText>
        <AppText variant="body" tone="mutedIndigo" style={styles.centeredText}>
          {message}
        </AppText>
        {onRetry ? (
          <DimensionalButton
            label={actionLabel}
            variant="amethyst"
            onPress={onRetry}
            style={styles.button}
          />
        ) : null}
      </View>
    </SculptedCard>
  );
}

type EmptyStateProps = {
  title: string;
  message: string;
  tone?: 'emerald' | 'indigo' | 'ember';
};

export function EmptyState({ title, message, tone = 'emerald' }: EmptyStateProps) {
  return (
    <SculptedCard tone={tone} style={styles.card}>
      <View style={styles.inner}>
        <AppText variant="heading" style={styles.centeredText}>
          {title}
        </AppText>
        <AppText
          variant="body"
          tone={tone === 'indigo' ? 'mutedIndigo' : 'muted'}
          style={styles.centeredText}
        >
          {message}
        </AppText>
      </View>
    </SculptedCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.lg,
  },
  inner: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  centeredText: {
    textAlign: 'center',
  },
  button: {
    marginTop: spacing.xs,
    minWidth: 140,
  },
});
