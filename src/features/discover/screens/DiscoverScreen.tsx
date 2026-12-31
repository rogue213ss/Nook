import { usePathname, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Animated, Easing, Image, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { radii, shadows, spacing } from '@/shared/theme';
import { useAppActive } from '@/shared/theme/useAppActive';
import { useReducedMotion } from '@/shared/theme/useReducedMotion';
import { AppText } from '@/shared/ui';

const GLADE_BG = require('../../../../assets/images/glade/glade-bg.webp');
const EMBERS_LANTERN = require('../../../../assets/images/glade/embers-lantern.png');
const ECHOES_ORB = require('../../../../assets/images/glade/echoes-orb.png');
const FERNS_FG = require('../../../../assets/images/glade/ferns-fg.png');
const OVERGROWTH_THUMB = require('../../../../assets/images/glade/overgrowth-thumb.webp');

export function DiscoverScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const appActive = useAppActive();
  const isDiscoverFocused = pathname === '/' || pathname.includes('discover');
  const shouldAnimate = appActive && isDiscoverFocused && !reducedMotion;

  const [notice, setNotice] = useState<string | null>(null);
  const [scrollY] = useState(() => new Animated.Value(0));
  const [orbitSpin] = useState(() => new Animated.Value(0));
  const [lanternGlow] = useState(() => new Animated.Value(0.75));
  const [echoPulse] = useState(() => new Animated.Value(0));
  const [starPulse] = useState(() => new Animated.Value(1));

  useEffect(() => {
    if (!shouldAnimate) {
      orbitSpin.stopAnimation();
      lanternGlow.stopAnimation();
      echoPulse.stopAnimation();
      starPulse.stopAnimation();
      lanternGlow.setValue(0.8);
      echoPulse.setValue(0.4);
      starPulse.setValue(1);
      return;
    }

    // Reset phase cleanly so native-driver loops always restart on Android resume.
    orbitSpin.setValue(0);
    lanternGlow.setValue(0.65);
    echoPulse.setValue(0);
    starPulse.setValue(1);

    const spin = Animated.loop(
      Animated.timing(orbitSpin, {
        toValue: 1,
        duration: 28000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    const flicker = Animated.loop(
      Animated.sequence([
        Animated.timing(lanternGlow, {
          toValue: 1,
          duration: 1400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(lanternGlow, {
          toValue: 0.65,
          duration: 1700,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    const wave = Animated.loop(
      Animated.timing(echoPulse, {
        toValue: 1,
        duration: 2600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    );
    const core = Animated.loop(
      Animated.sequence([
        Animated.timing(starPulse, {
          toValue: 1.12,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(starPulse, {
          toValue: 0.94,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );

    spin.start();
    flicker.start();
    wave.start();
    core.start();

    return () => {
      spin.stop();
      flicker.stop();
      wave.stop();
      core.stop();
      orbitSpin.stopAnimation();
      lanternGlow.stopAnimation();
      echoPulse.stopAnimation();
      starPulse.stopAnimation();
    };
  }, [echoPulse, lanternGlow, orbitSpin, shouldAnimate, starPulse]);

  const goldRotate = orbitSpin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const cyanRotate = orbitSpin.interpolate({ inputRange: [0, 1], outputRange: ['360deg', '0deg'] });
  const echoRingScale = echoPulse.interpolate({ inputRange: [0, 1], outputRange: [0.55, 1.45] });
  const echoRingOpacity = echoPulse.interpolate({
    inputRange: [0, 0.2, 1],
    outputRange: [0.1, 0.75, 0],
  });
  const skyParallax = scrollY.interpolate({
    inputRange: [0, 260],
    outputRange: [0, reducedMotion ? 0 : -36],
    extrapolate: 'clamp',
  });

  const showPreview = (label: string) => {
    setNotice(`${label} is a UI preview — backend features are not connected yet.`);
  };

  return (
    <View style={styles.root}>
      {/* Painted Midnight Glade Background with subtle scroll parallax */}
      <Animated.View
        pointerEvents="none"
        style={[styles.gladeBackdrop, { transform: [{ translateY: skyParallax }] }]}
      >
        <Image source={GLADE_BG} resizeMode="cover" style={styles.gladeImage} />
        <View style={styles.bgBottomFade} />
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: true,
        })}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + spacing.sm, paddingBottom: insets.bottom + 112 },
        ]}
      >
        {/* Ornate Header: ✦ NOOK ✦ */}
        <View style={styles.header}>
          <View style={styles.flourishLine} />
          <AppText style={styles.sparkle}>✦</AppText>
          <AppText accessibilityRole="header" style={styles.wordmark}>
            NOOK
          </AppText>
          <AppText style={styles.sparkle}>✦</AppText>
          <View style={styles.flourishLine} />
        </View>

        {/* THE CONSTELLATION — Radiant Intertwined 3D Orbital Rings */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="The Constellation"
          onPress={() => showPreview('The Constellation')}
          style={styles.constellationStage}
        >
          {/* Outer delicate celestial halo */}
          <View style={styles.outerHaloRing} />

          {/* Tilted Gold Orbital Ring */}
          <Animated.View
            pointerEvents="none"
            style={[styles.orbitGold, { transform: [{ rotate: goldRotate }] }]}
          >
            <View style={[styles.orbitNode, styles.nodeTop, { backgroundColor: '#F6E6B4' }]} />
            <View style={[styles.orbitNodeSm, styles.nodeRight, { backgroundColor: '#F6E6B4' }]} />
          </Animated.View>

          {/* Tilted Ice-Cyan Orbital Ring */}
          <Animated.View
            pointerEvents="none"
            style={[styles.orbitCyan, { transform: [{ rotate: cyanRotate }] }]}
          >
            <View style={[styles.orbitNode, styles.nodeLeft, { backgroundColor: '#B5EEF7' }]} />
          </Animated.View>

          {/* Secondary Tilted Elliptical Orbit */}
          <View pointerEvents="none" style={styles.orbitEllipseA} />
          <View pointerEvents="none" style={styles.orbitEllipseB} />

          {/* Radiant Central Star */}
          <Animated.View style={[styles.starCoreWrap, { transform: [{ scale: starPulse }] }]}>
            <View style={styles.starRayV} />
            <View style={styles.starRayH} />
            <View style={styles.starDiamond} />
            <View style={styles.starCenterDot} />
          </Animated.View>

          <AppText style={styles.heroLabel}>THE CONSTELLATION</AppText>
        </Pressable>

        {/* In-World Interactive Landmarks: EMBERS (Lantern) & ECHOES (Wave Orb) */}
        <View style={styles.landmarksRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Embers, text discovery"
            onPress={() => showPreview('Embers (Text Discovery)')}
            style={({ pressed }) => [
              styles.landmark,
              { transform: [{ scale: pressed ? 0.94 : 1 }] },
            ]}
          >
            <View style={styles.lanternScene}>
              <Animated.Image
                source={EMBERS_LANTERN}
                resizeMode="contain"
                style={[styles.lanternImage, { opacity: lanternGlow }]}
              />
            </View>
            <AppText style={styles.landmarkLabel}>EMBERS</AppText>
          </Pressable>

          {/* ECHOES: Illustrated floating orb + pulsing acoustic wave ring */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Echoes, voice discovery"
            onPress={() => showPreview('Echoes (Voice Discovery)')}
            style={({ pressed }) => [
              styles.landmark,
              { transform: [{ scale: pressed ? 0.94 : 1 }] },
            ]}
          >
            <View style={styles.echoScene}>
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.echoWaveRing,
                  { opacity: echoRingOpacity, transform: [{ scale: echoRingScale }] },
                ]}
              />
              <Image source={ECHOES_ORB} resizeMode="contain" style={styles.echoImage} />
            </View>
            <AppText style={styles.landmarkLabel}>ECHOES</AppText>
          </Pressable>
        </View>

        {notice ? (
          <View accessibilityRole="alert" style={styles.noticeBar}>
            <AppText variant="caption" style={styles.noticeText}>
              {notice}
            </AppText>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Dismiss notice"
              onPress={() => setNotice(null)}
              hitSlop={8}
            >
              <AppText variant="caption" style={styles.dismissText}>
                Close
              </AppText>
            </Pressable>
          </View>
        ) : null}

        {/* DISCOVER FEED (Anchored in the mossy undergrowth) */}
        <View style={styles.feedSection}>
          <AppText style={styles.feedHeading}>DISCOVER FEED</AppText>

          {/* Card 1: COSMIC DRIFT + JOIN ECHO pill */}
          <View style={[styles.feedCard, shadows.card]}>
            <View style={styles.cardRow}>
              <View style={styles.avatarRing}>
                <View style={styles.avatarInner}>
                  <AppText style={styles.avatarLetter}>C</AppText>
                </View>
                <View style={styles.onlineDot} />
              </View>
              <View style={styles.cardTextBlock}>
                <AppText style={styles.cardTitle}>COSMIC DRIFT</AppText>
                <AppText style={styles.cardSub}>Active user • Echo preview</AppText>
              </View>
              <Pressable
                accessibilityRole="button"
                onPress={() => showPreview('Join Echo')}
                style={({ pressed }) => [
                  styles.joinPill,
                  { transform: [{ scale: pressed ? 0.94 : 1 }] },
                ]}
              >
                <AppText style={styles.joinPillText}>JOIN ECHO</AppText>
              </Pressable>
            </View>
            <AppText style={styles.cardBody}>Gathering around the midnight glade...</AppText>
          </View>

          {/* Card 2: THE OVERGROWTH (Artwork Thumbnail Card) */}
          <Pressable
            accessibilityRole="button"
            onPress={() => showPreview('The Overgrowth')}
            style={({ pressed }) => [
              styles.feedCard,
              shadows.card,
              { transform: [{ scale: pressed ? 0.98 : 1 }] },
            ]}
          >
            <View style={styles.cardRow}>
              <Image source={OVERGROWTH_THUMB} resizeMode="cover" style={styles.thumbImage} />
              <View style={styles.cardTextBlock}>
                <AppText style={styles.cardTitle}>THE OVERGROWTH</AppText>
                <AppText style={styles.cardBody}>
                  Interactive cosmic botanical art and quiet friend discovery.
                </AppText>
              </View>
            </View>
          </Pressable>

          {/* Card 3: Classic Nook Friendship Actions (ADD / TEXT) */}
          <View style={[styles.feedCard, shadows.card]}>
            <View style={styles.cardRow}>
              <View style={[styles.avatarRing, { borderColor: '#B5D58A' }]}>
                <View style={styles.avatarInner}>
                  <AppText style={styles.avatarLetter}>M</AppText>
                </View>
              </View>
              <View style={styles.cardTextBlock}>
                <AppText style={styles.cardTitle}>MAYA, 23</AppText>
                <AppText style={styles.cardSub}>Sample preview • Shared 3 stars</AppText>
              </View>
            </View>
            <AppText style={styles.cardBody}>
              Night walks, indie folk, film cameras and late-night sketching over chai.
            </AppText>
            <View style={styles.actionRow}>
              <Pressable
                accessibilityRole="button"
                onPress={() => showPreview('Add Maya')}
                style={({ pressed }) => [
                  styles.smallBtn,
                  styles.btnAdd,
                  { transform: [{ scale: pressed ? 0.95 : 1 }] },
                ]}
              >
                <AppText style={styles.btnAddText}>ADD</AppText>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.navigate('/(tabs)/messages')}
                style={({ pressed }) => [
                  styles.smallBtn,
                  styles.btnText,
                  { transform: [{ scale: pressed ? 0.95 : 1 }] },
                ]}
              >
                <AppText style={styles.btnTextLabel}>TEXT</AppText>
              </Pressable>
            </View>
          </View>
        </View>
      </Animated.ScrollView>

      {/* Foreground Botanical Ferns & Violet Blossoms Framing */}
      <View pointerEvents="none" style={styles.fernsClip}>
        <Image source={FERNS_FG} resizeMode="contain" style={styles.fernsForeground} />
      </View>

      {/* Bottom-Center Saturn-Ringed `+` Orb */}
      <View
        pointerEvents="box-none"
        style={[styles.fabContainer, { bottom: Math.max(insets.bottom, 14) }]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Create new post or firefly"
          onPress={() => showPreview('Create (+)')}
          style={({ pressed }) => [
            styles.fabOuter,
            shadows.orb,
            { transform: [{ scale: pressed ? 0.92 : 1 }] },
          ]}
        >
          <View pointerEvents="none" style={styles.fabHaloRing} />
          <View style={styles.fabSphere}>
            <View pointerEvents="none" style={styles.fabSpecular} />
            <AppText style={styles.fabPlus}>+</AppText>
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0A1318',
  },
  gladeBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '100%',
    backgroundColor: '#0A1318',
    overflow: 'hidden',
  },
  gladeImage: {
    width: '100%',
    height: '100%',
  },
  bgBottomFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 220,
    backgroundColor: 'rgba(10, 19, 24, 0.55)',
  },
  scrollContent: {
    paddingHorizontal: spacing.md,
    paddingRight: 78, // Clear curved right-edge HUD cleanly
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 4,
    marginRight: -58, // Center visually across full screen width
  },
  flourishLine: {
    width: 44,
    height: 1,
    backgroundColor: 'rgba(210, 236, 232, 0.35)',
  },
  sparkle: {
    fontSize: 12,
    color: '#D8F5EE',
  },
  wordmark: {
    fontFamily: 'serif',
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: 6,
    color: '#E6F5F1',
    textShadowColor: 'rgba(155, 228, 245, 0.45)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 14,
  },
  constellationStage: {
    height: 228,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginRight: -58,
  },
  outerHaloRing: {
    position: 'absolute',
    width: 196,
    height: 196,
    borderRadius: 98,
    borderWidth: 1,
    borderColor: 'rgba(191, 235, 245, 0.28)',
  },
  orbitGold: {
    position: 'absolute',
    width: 176,
    height: 176,
    borderRadius: 88,
    borderWidth: 1.2,
    borderColor: 'rgba(242, 223, 164, 0.55)',
  },
  orbitCyan: {
    position: 'absolute',
    width: 152,
    height: 152,
    borderRadius: 76,
    borderWidth: 1.1,
    borderColor: 'rgba(155, 228, 245, 0.48)',
  },
  orbitEllipseA: {
    position: 'absolute',
    width: 210,
    height: 82,
    borderRadius: 41,
    borderWidth: 1.3,
    borderColor: 'rgba(242, 223, 164, 0.65)',
    transform: [{ rotate: '-28deg' }],
  },
  orbitEllipseB: {
    position: 'absolute',
    width: 210,
    height: 82,
    borderRadius: 41,
    borderWidth: 1.2,
    borderColor: 'rgba(155, 228, 245, 0.55)',
    transform: [{ rotate: '32deg' }],
  },
  orbitNode: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  orbitNodeSm: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  nodeTop: { top: -4, left: '50%', marginLeft: -4 },
  nodeRight: { right: -3, top: '48%' },
  nodeLeft: { left: -4, top: '50%', marginTop: -4 },
  starCoreWrap: {
    width: 68,
    height: 68,
    alignItems: 'center',
    justifyContent: 'center',
  },
  starRayV: {
    position: 'absolute',
    width: 4,
    height: 46,
    borderRadius: 2,
    backgroundColor: '#FFF3C4',
  },
  starRayH: {
    position: 'absolute',
    width: 46,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FFF3C4',
  },
  starDiamond: {
    position: 'absolute',
    width: 18,
    height: 18,
    backgroundColor: '#FFF7DA',
    transform: [{ rotate: '45deg' }],
  },
  starCenterDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
  },
  heroLabel: {
    position: 'absolute',
    bottom: 2,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2.2,
    color: '#E6F0EC',
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  landmarksRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    marginTop: 18,
    marginBottom: 18,
    marginRight: -16,
  },
  landmark: {
    alignItems: 'center',
    gap: 8,
    minWidth: 108,
  },
  lanternScene: {
    width: 108,
    height: 112,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lanternImage: {
    width: 104,
    height: 104,
  },
  echoScene: {
    width: 108,
    height: 112,
    alignItems: 'center',
    justifyContent: 'center',
  },
  echoWaveRing: {
    position: 'absolute',
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 1.6,
    borderColor: '#B5EEF7',
  },
  echoImage: {
    width: 108,
    height: 108,
  },
  landmarkLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    letterSpacing: 2,
    color: '#E7F0EE',
  },
  noticeBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.md,
    borderRadius: radii.md,
    backgroundColor: 'rgba(22, 34, 42, 0.92)',
    borderWidth: 1,
    borderColor: 'rgba(155, 228, 245, 0.38)',
  },
  noticeText: {
    flex: 1,
    color: '#DCEEF2',
  },
  dismissText: {
    color: '#9BE4F5',
    fontWeight: '700',
  },
  feedSection: {
    marginRight: -58,
    gap: 12,
  },
  feedHeading: {
    fontSize: 12.5,
    fontWeight: '700',
    letterSpacing: 1.8,
    color: '#DCE6E4',
    marginBottom: 2,
  },
  feedCard: {
    borderRadius: 14,
    padding: 14,
    gap: 8,
    backgroundColor: 'rgba(18, 30, 38, 0.92)',
    borderWidth: 1,
    borderColor: 'rgba(166, 214, 216, 0.2)',
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarRing: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#9BE4F5',
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInner: {
    flex: 1,
    width: '100%',
    borderRadius: 20,
    backgroundColor: '#2B2446',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    fontFamily: 'serif',
    fontSize: 17,
    fontWeight: '700',
    color: '#E6F0EC',
  },
  onlineDot: {
    position: 'absolute',
    right: -1,
    bottom: 0,
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: '#72E6B2',
    borderWidth: 2,
    borderColor: '#121E26',
  },
  cardTextBlock: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: '#EAF2F0',
  },
  cardSub: {
    fontSize: 11.5,
    color: '#9CB8B8',
  },
  cardBody: {
    fontSize: 12.5,
    lineHeight: 18,
    color: '#C2D0D0',
  },
  joinPill: {
    minHeight: 34,
    paddingHorizontal: 14,
    borderRadius: radii.full,
    backgroundColor: 'rgba(26, 48, 52, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(155, 228, 245, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  joinPillText: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: '#D8F5EE',
  },
  thumbImage: {
    width: 72,
    height: 56,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(155, 228, 245, 0.28)',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 2,
  },
  smallBtn: {
    flex: 1,
    minHeight: 38,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnAdd: {
    backgroundColor: 'rgba(181, 213, 138, 0.16)',
    borderColor: 'rgba(181, 213, 138, 0.55)',
  },
  btnAddText: {
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#DCECC4',
  },
  btnText: {
    backgroundColor: 'rgba(113, 98, 143, 0.28)',
    borderColor: 'rgba(215, 200, 240, 0.4)',
  },
  btnTextLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#E7E0F6',
  },
  fernsClip: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 220,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  fernsForeground: {
    width: '100%',
    height: undefined,
    aspectRatio: 864 / 1152,
  },
  fabContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 26,
  },
  fabOuter: {
    width: 78,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabHaloRing: {
    position: 'absolute',
    width: 76,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: 'rgba(184, 245, 230, 0.65)',
    transform: [{ rotate: '-14deg' }],
  },
  fabSphere: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#486C6A',
    borderWidth: 1.4,
    borderColor: '#AEEFE0',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  fabSpecular: {
    position: 'absolute',
    top: 4,
    width: 30,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgba(235, 255, 250, 0.25)',
  },
  fabPlus: {
    fontSize: 30,
    lineHeight: 32,
    fontWeight: '300',
    color: '#F2FCFA',
  },
});
