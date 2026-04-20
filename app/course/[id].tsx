import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../src/constants/colors';
import { Typography } from '../../src/constants/typography';
import { Spacing, Radius } from '../../src/constants/spacing';
import { useContentStore } from '../../src/store/contentStore';
import { usePlayerStore } from '../../src/store/playerStore';
import { MEDITATIONS } from '../../src/data/meditations';
import { SLEEP_CONTENT } from '../../src/data/sleep';
import { MUSIC_CONTENT } from '../../src/data/music';
import { ContentItem, NarratorType } from '../../src/types';
import { formatDuration } from '../../src/utils/time';

const ALL_CONTENT: ContentItem[] = [...MEDITATIONS, ...SLEEP_CONTENT, ...MUSIC_CONTENT];

export default function CourseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { isFavorite, toggleFavorite, isDownloaded, toggleDownload } = useContentStore();
  const { currentItem, isPlaying, narrator, setNarrator, loadAndPlay } = usePlayerStore();

  const item = ALL_CONTENT.find((c) => c.id === id);
  if (!item) return null;

  const relatedItems = (item.relatedIds ?? [])
    .map((rid) => ALL_CONTENT.find((c) => c.id === rid))
    .filter(Boolean) as ContentItem[];

  const fav = isFavorite(item.id);
  const downloaded = isDownloaded(item.id);
  const isCurrent = currentItem?.id === item.id;

  const isDark = item.category === 'sleep';
  const bg = isDark ? Colors.sleepBg : Colors.background;
  const textColor = isDark ? Colors.sleepText : Colors.textPrimary;
  const mutedColor = isDark ? 'rgba(232,232,240,0.5)' : Colors.textSecondary;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]} edges={['top']}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={[styles.hero, { backgroundColor: item.imageColor }]}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
            <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.heroEmoji}>{item.imageEmoji}</Text>
          <View style={styles.heroActions}>
            <TouchableOpacity onPress={() => toggleFavorite(item.id)} activeOpacity={0.7}>
              <Ionicons
                name={fav ? 'heart' : 'heart-outline'}
                size={26}
                color={fav ? Colors.accent : Colors.textPrimary}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => toggleDownload(item.id)} activeOpacity={0.7}>
              <Ionicons
                name={downloaded ? 'cloud-done' : 'cloud-download-outline'}
                size={26}
                color={downloaded ? Colors.primary : Colors.textPrimary}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Info */}
        <View style={[styles.infoSection, { backgroundColor: bg }]}>
          <Text style={[styles.badge, { color: mutedColor }]}>{item.subtitle}</Text>
          <Text style={[styles.title, { color: textColor }]}>{item.title}</Text>
          <Text style={[styles.duration, { color: mutedColor }]}>
            <Ionicons name="time-outline" size={14} /> {formatDuration(item.duration)}
          </Text>
          <Text style={[styles.description, { color: mutedColor }]}>{item.description}</Text>

          {/* Narrator toggle */}
          {item.narrator !== undefined && (
            <View style={[styles.narratorSection, isDark && styles.narratorSectionDark]}>
              <Text style={[styles.narratorLabel, { color: textColor }]}>Narrator</Text>
              <View style={styles.narratorBtns}>
                {(['female', 'male'] as NarratorType[]).map((n) => (
                  <TouchableOpacity
                    key={n}
                    style={[
                      styles.narratorBtn,
                      isDark && styles.narratorBtnDark,
                      narrator === n && styles.narratorBtnActive,
                    ]}
                    onPress={() => setNarrator(n)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.narratorBtnEmoji}>{n === 'female' ? '👩' : '👨'}</Text>
                    <Text
                      style={[
                        styles.narratorBtnText,
                        { color: narrator === n ? Colors.textWhite : textColor },
                      ]}
                    >
                      {n.charAt(0).toUpperCase() + n.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Play button */}
          <TouchableOpacity
            style={styles.playBtn}
            onPress={() => {
              if (isCurrent && isPlaying) {
                router.push(`/player/${item.id}`);
              } else {
                loadAndPlay(item);
                router.push(`/player/${item.id}`);
              }
            }}
            activeOpacity={0.85}
          >
            <LinearGradient colors={['#8E97FD', '#5D66E8']} style={styles.playBtnGradient}>
              <Ionicons
                name={isCurrent && isPlaying ? 'pause' : 'play'}
                size={24}
                color={Colors.textWhite}
              />
              <Text style={styles.playBtnLabel}>
                {isCurrent && isPlaying ? 'PLAYING' : 'PLAY NOW'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Related */}
        {relatedItems.length > 0 && (
          <View style={[styles.relatedSection, { backgroundColor: bg }]}>
            <Text style={[styles.relatedTitle, { color: textColor }]}>You Might Also Like</Text>
            <FlatList
              data={relatedItems}
              keyExtractor={(i) => i.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.relatedList}
              renderItem={({ item: ri }) => (
                <TouchableOpacity
                  style={[styles.relatedCard, { backgroundColor: ri.imageColor }]}
                  onPress={() => router.push(`/course/${ri.id}`)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.relatedEmoji}>{ri.imageEmoji}</Text>
                  <Text style={styles.relatedCardTitle} numberOfLines={2}>{ri.title}</Text>
                  <Text style={styles.relatedCardDuration}>{formatDuration(ri.duration)}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingBottom: 40 },
  hero: {
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  backBtn: {
    position: 'absolute',
    top: Spacing.md,
    left: Spacing.md,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: { fontSize: 80 },
  heroActions: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  infoSection: {
    padding: Spacing.layout ?? 20,
    gap: Spacing.sm,
  },
  badge: {
    ...Typography.caption,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  title: { ...Typography.h2, lineHeight: 38 },
  duration: { ...Typography.bodySmall },
  description: { ...Typography.body, lineHeight: 26, marginTop: Spacing.xs },
  narratorSection: {
    marginTop: Spacing.sm,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  narratorSectionDark: { backgroundColor: Colors.sleepCard },
  narratorLabel: { ...Typography.bodySmall, fontWeight: '600' },
  narratorBtns: { flexDirection: 'row', gap: Spacing.sm },
  narratorBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  narratorBtnDark: { backgroundColor: Colors.sleepSurface, borderColor: Colors.sleepSurface },
  narratorBtnActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  narratorBtnEmoji: { fontSize: 18 },
  narratorBtnText: { ...Typography.bodySmall, fontWeight: '600' },
  playBtn: {
    marginTop: Spacing.md,
    borderRadius: Radius.pill,
    overflow: 'hidden',
  },
  playBtnGradient: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  playBtnLabel: { ...Typography.label, color: Colors.textWhite },
  relatedSection: { padding: Spacing.layout ?? 20 },
  relatedTitle: { ...Typography.h4, marginBottom: Spacing.md },
  relatedList: { gap: Spacing.sm },
  relatedCard: {
    width: 130,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  relatedEmoji: { fontSize: 32 },
  relatedCardTitle: { ...Typography.bodySmall, fontWeight: '600', color: Colors.textPrimary },
  relatedCardDuration: { ...Typography.caption, color: 'rgba(60,60,80,0.5)' },
});
