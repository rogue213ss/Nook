import { Text, type TextProps } from 'react-native';

import { useTheme } from '@/shared/theme';

type AppTextVariant = 'wordmark' | 'title' | 'heading' | 'body' | 'label' | 'caption' | 'eyebrow';

type AppTextProps = TextProps & {
  variant?: AppTextVariant;
  tone?:
    'default' | 'muted' | 'mutedIndigo' | 'accent' | 'amethyst' | 'ember' | 'moonlight' | 'danger';
};

export function AppText({ variant = 'body', tone = 'default', style, ...rest }: AppTextProps) {
  const { colors, typography } = useTheme();

  const color =
    tone === 'muted'
      ? colors.muted
      : tone === 'mutedIndigo'
        ? colors.mutedIndigo
        : tone === 'accent'
          ? colors.accent
          : tone === 'amethyst'
            ? colors.amethystText
            : tone === 'ember'
              ? colors.emberText
              : tone === 'moonlight'
                ? colors.moonlight
                : tone === 'danger'
                  ? colors.danger
                  : colors.text;

  return <Text style={[typography[variant], { color }, style]} {...rest} />;
}
