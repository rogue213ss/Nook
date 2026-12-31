import { Tabs, usePathname, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Animated, BackHandler, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { radii, shadows, spacing, useTheme } from '@/shared/theme';
import { useAppActive } from '@/shared/theme/useAppActive';
import { useReducedMotion } from '@/shared/theme/useReducedMotion';
import { AppText } from '@/shared/ui';

type HudDest = {
  route: 'messages' | 'gaming' | 'profile';
  path: '/(tabs)/messages' | '/(tabs)/gaming' | '/(tabs)/profile';
  label: string;
  subtitle: string;
  hasUnread?: boolean;
};

const DESTINATIONS: HudDest[] = [
  {
    route: 'messages',
    path: '/(tabs)/messages',
    label: 'WHISPERS',
    subtitle: 'Messages',
    hasUnread: true,
  },
  {
    route: 'gaming',
    path: '/(tabs)/gaming',
    label: 'SUMMONS',
    subtitle: 'Gaming',
  },
  {
    route: 'profile',
    path: '/(tabs)/profile',
    label: 'SANCTUARY',
    subtitle: 'Profile',
  },
];

function ArcGlyph({
  route,
  color,
  active,
}: {
  route: HudDest['route'];
  color: string;
  active: boolean;
}) {
  if (route === 'messages') {
    return (
      <View style={styles.glyphWrap}>
        <View style={[styles.envelope, { borderColor: color, opacity: active ? 1 : 0.85 }]}>
          <View style={[styles.envFlap, { borderBottomColor: color }]} />
        </View>
      </View>
    );
  }
  if (route === 'gaming') {
    return (
      <View style={styles.glyphWrap}>
        <View style={[styles.planetCore, { borderColor: color }]} />
        <View style={[styles.planetRing, { borderColor: color }]} />
      </View>
    );
  }
  return (
    <View style={styles.glyphWrap}>
      <View style={[styles.sanctumArch, { borderColor: color }]}>
        <View style={[styles.sanctumDot, { backgroundColor: color }]} />
      </View>
    </View>
  );
}

export default function TabsLayout() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const appActive = useAppActive();
  const [expanded, setExpanded] = useState(false);
  const [pulse] = useState(() => new Animated.Value(0.6));

  useEffect(() => {
    if (reducedMotion || !appActive) {
      pulse.stopAnimation();
      pulse.setValue(0.6);
      return;
    }
    pulse.setValue(0.45);
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 1800, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.45, duration: 1800, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => {
      loop.stop();
      pulse.stopAnimation();
    };
  }, [appActive, pulse, reducedMotion]);

  useEffect(() => {
    if (!expanded) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setExpanded(false);
      return true;
    });
    return () => sub.remove();
  }, [expanded]);

  const navigate = useCallback(
    (path: HudDest['path'] | '/(tabs)/discover') => {
      setExpanded(false);
      router.navigate(path);
    },
    [router],
  );

  const isRouteActive = (route: HudDest['route']) => pathname.includes(route);

  return (
    <View style={[styles.root, { backgroundColor: colors.obsidian }]}>
      <Tabs
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: colors.background },
        }}
        tabBar={() => null}
      >
        <Tabs.Screen name="discover" options={{ title: 'Discover' }} />
        <Tabs.Screen name="messages" options={{ title: 'Whispers' }} />
        <Tabs.Screen name="gaming" options={{ title: 'Summons' }} />
        <Tabs.Screen name="profile" options={{ title: 'Sanctuary' }} />
      </Tabs>

      {/* Curved Right-Edge Celestial Arc HUD (modeled on reference) */}
      <View
        pointerEvents="box-none"
        style={[
          styles.arcContainer,
          {
            top: Math.max(insets.top + 170, 210),
            right: insets.right,
          },
        ]}
      >
        <View
          style={[
            styles.arcShell,
            shadows.orb,
            {
              backgroundColor: 'rgba(13, 24, 28, 0.88)',
              borderColor: 'rgba(166, 224, 216, 0.36)',
            },
          ]}
        >
          {/* Inner engraved celestial rail line */}
          <View pointerEvents="none" style={styles.innerRailLine} />

          {/* Glowing edge-node indicator */}
          <Animated.View pointerEvents="none" style={[styles.edgeNodeHalo, { opacity: pulse }]}>
            <View style={[styles.edgeNodeCore, { backgroundColor: '#B8F5E6' }]} />
          </Animated.View>

          {DESTINATIONS.map((dest) => {
            const active = isRouteActive(dest.route);
            const iconColor = active ? '#B8F5E6' : '#D5E2E0';

            return (
              <Pressable
                key={dest.route}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                accessibilityLabel={`${dest.label}, ${dest.subtitle}`}
                onPress={() => navigate(dest.path)}
                style={({ pressed }) => [
                  styles.arcItem,
                  { transform: [{ scale: pressed ? 0.92 : 1 }] },
                ]}
              >
                <View style={styles.glyphOuter}>
                  <ArcGlyph route={dest.route} color={iconColor} active={active} />
                  {dest.hasUnread ? (
                    <View
                      style={[
                        styles.unreadDot,
                        { backgroundColor: '#7FEBD4', borderColor: '#0D181C' },
                      ]}
                    />
                  ) : null}
                </View>
                <AppText
                  variant="eyebrow"
                  style={[
                    styles.arcLabel,
                    { color: active ? '#B8F5E6' : 'rgba(213, 226, 224, 0.88)' },
                  ]}
                >
                  {dest.label}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Expandable quick-dismiss overlay (reserved for future full HUD expansion) */}
      {expanded ? (
        <Pressable
          accessibilityLabel="Close overlay"
          onPress={() => setExpanded(false)}
          style={styles.dismissLayer}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  arcContainer: {
    position: 'absolute',
    zIndex: 25,
    width: 82,
    alignItems: 'flex-end',
  },
  arcShell: {
    width: 78,
    paddingVertical: 28,
    paddingLeft: 10,
    paddingRight: 4,
    borderTopLeftRadius: 96,
    borderBottomLeftRadius: 96,
    borderWidth: 1.3,
    borderRightWidth: 0,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.lg,
  },
  innerRailLine: {
    position: 'absolute',
    top: 14,
    bottom: 14,
    left: 6,
    right: 0,
    borderTopLeftRadius: 88,
    borderBottomLeftRadius: 88,
    borderWidth: 0.75,
    borderRightWidth: 0,
    borderColor: 'rgba(215, 200, 240, 0.22)',
  },
  edgeNodeHalo: {
    position: 'absolute',
    left: -6,
    top: '48%',
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: 'rgba(127, 235, 212, 0.34)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  edgeNodeCore: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  arcItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    minWidth: 48,
    minHeight: 48,
  },
  glyphOuter: {
    width: 30,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyphWrap: {
    width: 24,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadDot: {
    position: 'absolute',
    top: -1,
    right: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.5,
  },
  envelope: {
    width: 20,
    height: 14,
    borderRadius: 3,
    borderWidth: 1.6,
    overflow: 'hidden',
    alignItems: 'center',
  },
  envFlap: {
    width: 10,
    height: 10,
    borderBottomWidth: 1.5,
    transform: [{ rotate: '45deg' }, { translateY: -6 }],
  },
  planetCore: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.6,
  },
  planetRing: {
    position: 'absolute',
    width: 24,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.4,
    transform: [{ rotate: '-22deg' }],
  },
  sanctumArch: {
    width: 18,
    height: 18,
    borderTopLeftRadius: 9,
    borderTopRightRadius: 9,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    borderWidth: 1.6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sanctumDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    marginTop: 2,
  },
  arcLabel: {
    fontSize: 7.5,
    letterSpacing: 0.7,
    lineHeight: 10,
  },
  dismissLayer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 24,
  },
});

export { radii };
