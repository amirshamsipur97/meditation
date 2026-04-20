import React from 'react';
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
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../../src/constants/colors';
import { Typography } from '../../../src/constants/typography';
import { Spacing, Radius } from '../../../src/constants/spacing';
import { ContentCard } from '../../../src/components/ui/ContentCard';
import { SectionHeader } from '../../../src/components/ui/SectionHeader';
import { SLEEP_STORIES, SLEEP_MUSIC } from '../../../src/data/sleep';

export default function SleepScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="light" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <LinearGradient
          colors={['#3A3A6E', '#1C1C2E']}
          style={styles.hero}
        >
          <Text style={styles.heroEmoji}>🌙</Text>
          <Text style={styles.heroGreeting}>Good evening</Text>
          <Text style={styles.heroTitle}>Sleep well, wake{'\n'}refreshed</Text>
          <Text style={styles.heroSubtitle}>
            Drift into peaceful sleep with our curated{'\n'}stories and soundscapes.
          </Text>
        </LinearGradient>

        {/* Sleep Stories */}
        <View style={styles.section}>
          <SectionHeader
            title="Sleep Stories"
            dark
            onSeeAll={() => {}}
            style={styles.sectionHeader}
          />
          <FlatList
            data={SLEEP_STORIES}
            keyExtractor={(i) => i.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.listPad}
            renderItem={({ item }) => (
              <ContentCard
                item={item}
                onPress={() => router.push(`/course/${item.id}`)}
                dark
              />
            )}
          />
        </View>

        {/* Sleep Music */}
        <View style={styles.section}>
          <SectionHeader
            title="Sleep Music"
            dark
            onSeeAll={() => {}}
            style={styles.sectionHeader}
          />
          <FlatList
            data={SLEEP_MUSIC}
            keyExtractor={(i) => i.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.listPad}
            renderItem={({ item }) => (
              <ContentCard
                item={item}
                onPress={() => router.push(`/course/${item.id}`)}
                dark
              />
            )}
          />
        </View>

        {/* Recent */}
        <View style={styles.section}>
          <SectionHeader title="All Sleep Content" dark style={styles.sectionHeader} />
          <View style={styles.listPad}>
            {[...SLEEP_STORIES, ...SLEEP_MUSIC].slice(0, 6).map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.listItem}
                onPress={() => router.push(`/course/${item.id}`)}
                activeOpacity={0.85}
              >
                <View style={[styles.listImage, { backgroundColor: item.imageColor }]}>
                  <Text style={styles.listEmoji}>{item.imageEmoji}</Text>
                </View>
                <View style={styles.listInfo}>
                  <Text style={styles.listSubtitle}>{item.subtitle}</Text>
                  <Text style={styles.listTitle}>{item.title}</Text>
                  <Text style={styles.listDuration}>
                    {Math.floor(item.duration / 60)} min
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.sleepBg },
  container: { flex: 1, backgroundColor: Colors.sleepBg },
  content: { paddingBottom: 32 },

  hero: {
    paddingHorizontal: Spacing.layout ?? 20,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxl,
    gap: Spacing.sm,
  },
  heroEmoji: { fontSize: 40 },
  heroGreeting: { ...Typography.body, color: 'rgba(255,255,255,0.6)' },
  heroTitle: {
    ...Typography.h1,
    color: Colors.textWhite,
    lineHeight: 44,
  },
  heroSubtitle: { ...Typography.body, color: 'rgba(255,255,255,0.55)', lineHeight: 24 },

  section: { marginBottom: Spacing.xl },
  sectionHeader: { paddingBottom: Spacing.sm },
  listPad: { paddingHorizontal: Spacing.layout ?? 20, gap: Spacing.sm },

  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.sleepCard,
    borderRadius: Radius.lg,
    padding: Spacing.sm,
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  listImage: {
    width: 64,
    height: 64,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listEmoji: { fontSize: 26 },
  listInfo: { flex: 1 },
  listSubtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  listTitle: { ...Typography.bodySmall, fontWeight: '600', color: Colors.sleepText },
  listDuration: { ...Typography.caption, color: Colors.textSecondary },
});
