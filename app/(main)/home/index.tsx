import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../../src/constants/colors';
import { Typography } from '../../../src/constants/typography';
import { Spacing, Radius } from '../../../src/constants/spacing';
import { ContentCard } from '../../../src/components/ui/ContentCard';
import { SectionHeader } from '../../../src/components/ui/SectionHeader';
import { useAuthStore } from '../../../src/store/authStore';
import { MEDITATIONS } from '../../../src/data/meditations';
import { SLEEP_CONTENT } from '../../../src/data/sleep';
import { MUSIC_CONTENT } from '../../../src/data/music';
import { getGreeting } from '../../../src/utils/time';
import { ContentItem } from '../../../src/types';

const DAILY_THOUGHT = {
  quote: '"The present moment is the only time over which we have dominion."',
  author: '— Thich Nhat Hanh',
};

export default function HomeScreen() {
  const router = useRouter();
  const { user, selectedTopics } = useAuthStore();

  const recommended: ContentItem[] = (() => {
    if (selectedTopics.length === 0) return MEDITATIONS.slice(0, 5);
    const tagged = MEDITATIONS.filter((m) =>
      m.tags.some((t) => selectedTopics.includes(t))
    );
    return tagged.length > 0 ? tagged.slice(0, 6) : MEDITATIONS.slice(0, 6);
  })();

  const featured = MEDITATIONS.find((m) => m.isFeatured) ?? MEDITATIONS[0];
  const sleepFeatured = SLEEP_CONTENT[0];
  const musicFeatured = MUSIC_CONTENT[0];

  const navigateTo = (item: ContentItem) => {
    router.push(`/course/${item.id}`);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{getGreeting()},</Text>
          <Text style={styles.name}>{user?.name?.split(' ')[0] ?? 'friend'} 👋</Text>
        </View>
        <TouchableOpacity style={styles.notifBtn} activeOpacity={0.7}>
          <Ionicons name="notifications-outline" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
      </View>

      {/* Daily Thought */}
      <LinearGradient
        colors={['#8E97FD', '#5D66E8']}
        style={styles.dailyCard}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.dailyLeft}>
          <Text style={styles.dailyBadge}>DAILY THOUGHT</Text>
          <Text style={styles.dailyQuote}>{DAILY_THOUGHT.quote}</Text>
          <Text style={styles.dailyAuthor}>{DAILY_THOUGHT.author}</Text>
        </View>
        <Text style={styles.dailyEmoji}>💭</Text>
      </LinearGradient>

      {/* Featured Meditation */}
      <View style={styles.section}>
        <SectionHeader title="Featured" onSeeAll={() => router.push('/(main)/meditate')} />
        <View style={styles.sectionPadding}>
          <TouchableOpacity
            style={[styles.featuredCard, { backgroundColor: featured.imageColor }]}
            onPress={() => navigateTo(featured)}
            activeOpacity={0.85}
          >
            <View style={styles.featuredInfo}>
              <Text style={styles.featuredBadge}>{featured.subtitle}</Text>
              <Text style={styles.featuredTitle}>{featured.title}</Text>
              <Text style={styles.featuredDuration}>
                {Math.floor(featured.duration / 60)} min · {featured.narrator === 'female' ? 'Female' : 'Male'} voice
              </Text>
            </View>
            <Text style={styles.featuredEmoji}>{featured.imageEmoji}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Recommended */}
      <View style={styles.section}>
        <SectionHeader title="Recommended for You" onSeeAll={() => router.push('/(main)/meditate')} />
        <FlatList
          data={recommended}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
          renderItem={({ item }) => (
            <ContentCard item={item} onPress={() => navigateTo(item)} />
          )}
        />
      </View>

      {/* Sleep section */}
      <View style={styles.section}>
        <SectionHeader title="Sleep Stories" onSeeAll={() => router.push('/(main)/sleep')} />
        <FlatList
          data={SLEEP_CONTENT.slice(0, 4)}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
          renderItem={({ item }) => (
            <ContentCard
              item={item}
              onPress={() => router.push(`/course/${item.id}`)}
              dark
            />
          )}
        />
      </View>

      {/* Music section */}
      <View style={styles.section}>
        <SectionHeader title="Relaxing Music" onSeeAll={() => router.push('/(main)/music')} />
        <FlatList
          data={MUSIC_CONTENT.slice(0, 4)}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
          renderItem={({ item }) => (
            <ContentCard item={item} onPress={() => router.push(`/course/${item.id}`)} />
          )}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { paddingBottom: 24 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.layout ?? 20,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  greeting: { ...Typography.body, color: Colors.textSecondary },
  name: { ...Typography.h2, color: Colors.textPrimary },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dailyCard: {
    marginHorizontal: Spacing.layout ?? 20,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  dailyLeft: { flex: 1, gap: Spacing.xs },
  dailyBadge: {
    ...Typography.caption,
    color: 'rgba(255,255,255,0.8)',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  dailyQuote: {
    ...Typography.bodySmall,
    color: Colors.textWhite,
    fontStyle: 'italic',
    lineHeight: 22,
  },
  dailyAuthor: { ...Typography.caption, color: 'rgba(255,255,255,0.7)' },
  dailyEmoji: { fontSize: 40 },

  section: { marginBottom: Spacing.xl },
  sectionPadding: { paddingHorizontal: Spacing.layout ?? 20, marginTop: Spacing.md },

  featuredCard: {
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 120,
  },
  featuredInfo: { flex: 1, gap: 4 },
  featuredBadge: {
    ...Typography.caption,
    color: 'rgba(60,60,80,0.6)',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  featuredTitle: { ...Typography.h3, color: Colors.textPrimary },
  featuredDuration: { ...Typography.caption, color: 'rgba(60,60,80,0.5)' },
  featuredEmoji: { fontSize: 52 },

  horizontalList: {
    paddingHorizontal: Spacing.layout ?? 20,
    paddingTop: Spacing.md,
    gap: Spacing.sm,
  },
});
