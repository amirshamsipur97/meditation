import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../../src/constants/colors';
import { Typography } from '../../../src/constants/typography';
import { Spacing, Radius } from '../../../src/constants/spacing';
import { CategoryChip } from '../../../src/components/ui/CategoryChip';
import { SectionHeader } from '../../../src/components/ui/SectionHeader';
import { MUSIC_CONTENT, MUSIC_CATEGORIES } from '../../../src/data/music';
import { usePlayerStore } from '../../../src/store/playerStore';
import { ContentItem } from '../../../src/types';
import { formatDuration } from '../../../src/utils/time';

export default function MusicScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { currentItem, isPlaying, loadAndPlay } = usePlayerStore();

  const filtered = selectedCategory === 'all'
    ? MUSIC_CONTENT
    : MUSIC_CONTENT.filter((m) =>
        m.subtitle.toLowerCase().includes(selectedCategory) ||
        m.tags.includes(selectedCategory)
      );

  const handlePlay = (item: ContentItem) => {
    loadAndPlay(item);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar style="dark" />

      <View style={styles.header}>
        <Text style={styles.title}>Music</Text>
        <Text style={styles.subtitle}>Sounds for your soul</Text>
      </View>

      {/* Category chips */}
      <FlatList
        data={MUSIC_CATEGORIES}
        keyExtractor={(c) => c.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
        renderItem={({ item }) => (
          <CategoryChip
            label={item.label}
            selected={selectedCategory === item.id}
            onPress={() => setSelectedCategory(item.id)}
          />
        )}
      />

      {/* Featured */}
      <View style={styles.section}>
        <TouchableOpacity
          style={[styles.featuredCard, { backgroundColor: MUSIC_CONTENT[0].imageColor }]}
          onPress={() => router.push(`/course/${MUSIC_CONTENT[0].id}`)}
          activeOpacity={0.85}
        >
          <Text style={styles.featuredEmoji}>{MUSIC_CONTENT[0].imageEmoji}</Text>
          <View style={styles.featuredInfo}>
            <Text style={styles.featuredSubtitle}>{MUSIC_CONTENT[0].subtitle}</Text>
            <Text style={styles.featuredTitle}>{MUSIC_CONTENT[0].title}</Text>
            <Text style={styles.featuredDuration}>{formatDuration(MUSIC_CONTENT[0].duration)}</Text>
          </View>
          <TouchableOpacity
            style={styles.playFeaturedBtn}
            onPress={() => handlePlay(MUSIC_CONTENT[0])}
            activeOpacity={0.8}
          >
            <Ionicons
              name={currentItem?.id === MUSIC_CONTENT[0].id && isPlaying ? 'pause' : 'play'}
              size={24}
              color={Colors.textWhite}
            />
          </TouchableOpacity>
        </TouchableOpacity>
      </View>

      {/* Track list */}
      <SectionHeader title="All Tracks" style={styles.listHeader} />
      <View style={styles.trackList}>
        {filtered.map((item) => {
          const isCurrent = currentItem?.id === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.trackRow, isCurrent && styles.trackRowActive]}
              onPress={() => router.push(`/course/${item.id}`)}
              activeOpacity={0.8}
            >
              <View style={[styles.trackImage, { backgroundColor: item.imageColor }]}>
                <Text style={styles.trackEmoji}>{item.imageEmoji}</Text>
              </View>
              <View style={styles.trackInfo}>
                <Text style={styles.trackSubtitle}>{item.subtitle}</Text>
                <Text style={[styles.trackTitle, isCurrent && styles.trackTitleActive]}>
                  {item.title}
                </Text>
                <Text style={styles.trackDuration}>{formatDuration(item.duration)}</Text>
              </View>
              <TouchableOpacity
                style={styles.playBtn}
                onPress={() => handlePlay(item)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={isCurrent && isPlaying ? 'pause-circle' : 'play-circle-outline'}
                  size={36}
                  color={isCurrent ? Colors.primary : Colors.textSecondary}
                />
              </TouchableOpacity>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { paddingBottom: 32 },
  header: {
    paddingHorizontal: Spacing.layout ?? 20,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  title: { ...Typography.h2, color: Colors.textPrimary },
  subtitle: { ...Typography.body, color: Colors.textSecondary, marginTop: 4 },
  chips: {
    paddingHorizontal: Spacing.layout ?? 20,
    paddingBottom: Spacing.md,
    gap: Spacing.xs,
  },
  section: { paddingHorizontal: Spacing.layout ?? 20, marginBottom: Spacing.lg },
  featuredCard: {
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  featuredEmoji: { fontSize: 48 },
  featuredInfo: { flex: 1 },
  featuredSubtitle: {
    ...Typography.caption,
    color: 'rgba(60,60,80,0.55)',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  featuredTitle: { ...Typography.h3, color: Colors.textPrimary },
  featuredDuration: { ...Typography.caption, color: 'rgba(60,60,80,0.5)' },
  playFeaturedBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listHeader: { marginBottom: Spacing.sm },
  trackList: { paddingHorizontal: Spacing.layout ?? 20, gap: Spacing.sm },
  trackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.sm,
    gap: Spacing.sm,
  },
  trackRowActive: { borderWidth: 1.5, borderColor: Colors.primary },
  trackImage: {
    width: 56,
    height: 56,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trackEmoji: { fontSize: 22 },
  trackInfo: { flex: 1 },
  trackSubtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  trackTitle: { ...Typography.bodySmall, fontWeight: '600', color: Colors.textPrimary },
  trackTitleActive: { color: Colors.primary },
  trackDuration: { ...Typography.caption, color: Colors.textSecondary },
  playBtn: { padding: Spacing.xs },
});
