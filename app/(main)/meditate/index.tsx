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
import { Colors } from '../../../src/constants/colors';
import { Typography } from '../../../src/constants/typography';
import { Spacing, Radius } from '../../../src/constants/spacing';
import { CategoryChip } from '../../../src/components/ui/CategoryChip';
import { ContentCard } from '../../../src/components/ui/ContentCard';
import { SectionHeader } from '../../../src/components/ui/SectionHeader';
import { MEDITATIONS, MEDITATION_CATEGORIES } from '../../../src/data/meditations';
import { useContentStore } from '../../../src/store/contentStore';

export default function MeditateScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { favoriteIds } = useContentStore();

  const filtered = selectedCategory === 'all'
    ? MEDITATIONS
    : selectedCategory === 'my'
    ? MEDITATIONS.filter((m) => favoriteIds.includes(m.id))
    : MEDITATIONS.filter((m) => m.tags.includes(selectedCategory));

  const featured = MEDITATIONS.find((m) => m.isFeatured) ?? MEDITATIONS[0];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar style="dark" />

      <View style={styles.header}>
        <Text style={styles.title}>Meditate</Text>
        <Text style={styles.subtitle}>Find your moment of stillness</Text>
      </View>

      {/* Category chips */}
      <FlatList
        data={MEDITATION_CATEGORIES}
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
          style={[styles.featuredCard, { backgroundColor: featured.imageColor }]}
          onPress={() => router.push(`/course/${featured.id}`)}
          activeOpacity={0.85}
        >
          <View style={styles.featuredLeft}>
            <Text style={styles.featuredBadge}>{featured.subtitle}</Text>
            <Text style={styles.featuredTitle}>{featured.title}</Text>
            <Text style={styles.featuredDesc} numberOfLines={2}>{featured.description}</Text>
            <View style={styles.startBtn}>
              <Text style={styles.startLabel}>START</Text>
            </View>
          </View>
          <Text style={styles.featuredEmoji}>{featured.imageEmoji}</Text>
        </TouchableOpacity>
      </View>

      {/* Grid list */}
      <SectionHeader
        title={
          selectedCategory === 'all'
            ? 'All Meditations'
            : `${MEDITATION_CATEGORIES.find((c) => c.id === selectedCategory)?.label ?? ''}`
        }
        style={styles.gridHeader}
      />

      {filtered.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>🧘</Text>
          <Text style={styles.emptyText}>No meditations here yet</Text>
          <Text style={styles.emptySubtext}>Try a different category</Text>
        </View>
      ) : (
        <View style={styles.grid}>
          {filtered.map((item) => (
            <ContentCard
              key={item.id}
              item={item}
              onPress={() => router.push(`/course/${item.id}`)}
            />
          ))}
        </View>
      )}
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
    justifyContent: 'space-between',
    minHeight: 160,
  },
  featuredLeft: { flex: 1, gap: Spacing.sm },
  featuredBadge: {
    ...Typography.caption,
    color: 'rgba(60,60,80,0.55)',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  featuredTitle: { ...Typography.h3, color: Colors.textPrimary },
  featuredDesc: { ...Typography.bodySmall, color: 'rgba(60,60,80,0.65)', lineHeight: 20 },
  startBtn: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
    marginTop: Spacing.xs,
  },
  startLabel: { ...Typography.label, color: Colors.textWhite, fontSize: 12 },
  featuredEmoji: { fontSize: 56 },
  gridHeader: { marginBottom: Spacing.sm },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.layout ?? 20,
    gap: Spacing.sm,
  },
  empty: { alignItems: 'center', padding: Spacing.xxl, gap: Spacing.sm },
  emptyEmoji: { fontSize: 48 },
  emptyText: { ...Typography.h4, color: Colors.textPrimary },
  emptySubtext: { ...Typography.body, color: Colors.textSecondary },
});
