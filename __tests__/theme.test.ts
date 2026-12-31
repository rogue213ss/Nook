import { colors, radii, spacing, typography } from '@/shared/theme';

describe('Abyssal Garden theme tokens', () => {
  it('defines matching keys for light and dark palettes', () => {
    expect(Object.keys(colors.light).sort()).toEqual(Object.keys(colors.dark).sort());
  });

  it('uses the Abyssal Garden dark palette anchors', () => {
    expect(colors.dark.obsidian).toBe('#080B0D');
    expect(colors.dark.background).toBe('#0C1715');
    expect(colors.dark.surface).toBe('#10251F');
    expect(colors.dark.surfaceIndigo).toBe('#17172A');
    expect(colors.dark.amethyst).toBe('#71628F');
    expect(colors.dark.accent).toBe('#B5D58A');
    expect(colors.dark.text).toBe('#D5D9D0');
    expect(colors.dark.muted).toBe('#89958F');
  });

  it('uses an ascending spacing scale', () => {
    expect(spacing.xs).toBeLessThan(spacing.sm);
    expect(spacing.sm).toBeLessThan(spacing.md);
    expect(spacing.md).toBeLessThan(spacing.lg);
    expect(spacing.lg).toBeLessThan(spacing.xl);
  });

  it('defines core radii and typography hierarchy', () => {
    expect(radii.sm).toBeLessThan(radii.md);
    expect(radii.md).toBeLessThan(radii.lg);
    expect(radii.lg).toBeLessThan(radii.xl);
    expect(typography.title.fontSize).toBeGreaterThan(typography.heading.fontSize);
    expect(typography.heading.fontSize).toBeGreaterThan(typography.body.fontSize);
    expect(typography.body.fontSize).toBeGreaterThan(typography.label.fontSize);
    expect(typography.label.fontSize).toBeGreaterThan(typography.caption.fontSize);
  });
});
