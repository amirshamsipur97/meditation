import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../src/constants/colors';
import { Typography } from '../../src/constants/typography';
import { Spacing, Radius } from '../../src/constants/spacing';
import { AudioControls } from '../../src/components/ui/AudioControls';
import { usePlayerStore } from '../../src/store/playerStore';
import { useContentStore } from '../../src/store/contentStore';
import { MEDITATIONS } from '../../src/data/meditations';
import { SLEEP_CONTENT } from '../../src/data/sleep';
import { MUSIC_CONTENT } from '../../src/data/music';
import { ContentItem } from '../../src/types';

const ALL_CONTENT: ContentItem[] = [...MEDITATIONS, ...SLEEP_CONTENT, ...MUSIC_CONTENT];
const { height } = Dimensions.get('window');

export default function PlayerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { currentItem, isPlaying, isLoading, position, duration, togglePlayPause, seekTo, skip, loadAndPlay } =
    usePlayerStore();
  const { isFavorite, toggleFavorite } = useContentStore();

  const item = ALL_CONTENT.find((c) => c.id === id);

  useEffect(() => {
    if (item && currentItem?.id !== item.id) {
      loadAndPlay(item);
    }
  }, [id]);

  const displayItem = item ?? currentItem;
  if (!displayItem) return null;

  const fav = isFavorite(displayItem.id);
  const isDark = displayItem.category === 'sleep';

  const gradientColors: [string, string, string] = isDark
    ? ['#3A3A6E', '#1C1C2E', '#0D0D1A']
    : ['#E8EAFE', '#F0F1FF', '#FAFAFE'];

  const textColor = isDark ? Colors.sleepText : Colors.textPrimary;
  const mutedColor = isDark ? 'rgba(232,232,240,0.55)' : Colors.textSecondary;

  return (
    <SafeAreaView style={styles.safe} edges={[]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <LinearGradient colors={gradientColors} style={styles.gradient}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.topBtn} activeOpacity={0.7}>
            <Ionicons name="chevron-down" size={28} color={textColor} />
          </TouchableOpacity>
          <View style={styles.topCenter}>
            <Text style={[styles.topBadge, { color: mutedColor }]}>NOW PLAYING</Text>
          </View>
          <TouchableOpacity
            onPress={() => toggleFavorite(displayItem.id)}
            style={styles.topBtn}
            activeOpacity={0.7}
          >
            <Ionicons
              name={fav ? 'heart' : 'heart-outline'}
              size={24}
              color={fav ? Colors.accent : textColor}
            />
          </TouchableOpacity>
        </View>

        {/* Album art */}
        <View style={styles.artContainer}>
          <View style={[styles.artCircle, { backgroundColor: displayItem.imageColor }]}>
            <Text style={styles.artEmoji}>{displayItem.imageEmoji}</Text>
          </View>
          {isPlaying && (
            <View style={styles.pulseRing} />
          )}
        </View>

        {/* Track info */}
        <View style={styles.trackInfo}>
          <Text style={[styles.trackBadge, { color: mutedColor }]}>{displayItem.subtitle}</Text>
          <Text style={[styles.trackTitle, { color: textColor }]}>{displayItem.title}</Text>
          <Text style={[styles.trackSub, { color: mutedColor }]}>Silent Moon</Text>
        </View>

        {/* Audio controls */}
        <View style={styles.controlsSection}>
          <AudioControls
            isPlaying={isPlaying}
            isLoading={isLoading}
            position={position}
            duration={duration || displayItem.duration}
            onPlayPause={togglePlayPause}
            onSkipBack={() => skip(-15)}
            onSkipForward={() => skip(15)}
            onSeek={seekTo}
            dark={isDark}
          />
        </View>

        {/* Bottom actions */}
        <View style={styles.bottomActions}>
          <TouchableOpacity style={styles.bottomBtn} activeOpacity={0.7}>
            <Ionicons name="shuffle" size={22} color={mutedColor} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.bottomBtn} activeOpacity={0.7}>
            <Ionicons name="repeat" size={22} color={mutedColor} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.bottomBtn}
            onPress={() => router.push(`/course/${displayItem.id}`)}
            activeOpacity={0.7}
          >
            <Ionicons name="list" size={22} color={mutedColor} />
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  gradient: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.layout ?? 20,
    paddingTop: Spacing.xl + 8,
    paddingBottom: Spacing.md,
  },
  topBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topCenter: { flex: 1, alignItems: 'center' },
  topBadge: { ...Typography.caption, letterSpacing: 2, textTransform: 'uppercase' },
  artContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: Spacing.xxl,
    position: 'relative',
  },
  artCircle: {
    width: height * 0.28,
    height: height * 0.28,
    borderRadius: height * 0.14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  artEmoji: { fontSize: height * 0.1 },
  pulseRing: {
    position: 'absolute',
    width: height * 0.32,
    height: height * 0.32,
    borderRadius: height * 0.16,
    borderWidth: 2,
    borderColor: Colors.primary,
    opacity: 0.3,
  },
  trackInfo: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.xs,
    marginBottom: Spacing.xl,
  },
  trackBadge: { ...Typography.caption, letterSpacing: 1.5, textTransform: 'uppercase' },
  trackTitle: { ...Typography.h2, textAlign: 'center' },
  trackSub: { ...Typography.body },
  controlsSection: {
    paddingHorizontal: Spacing.layout ?? 20,
    marginBottom: Spacing.lg,
  },
  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.xl,
    paddingHorizontal: Spacing.layout ?? 20,
    paddingBottom: Spacing.xxl,
  },
  bottomBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
