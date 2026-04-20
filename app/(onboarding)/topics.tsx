import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../src/constants/colors';
import { Typography } from '../../src/constants/typography';
import { Spacing, Radius } from '../../src/constants/spacing';
import { TopicCard } from '../../src/components/ui/TopicCard';
import { TOPICS } from '../../src/data/topics';
import { useAuthStore } from '../../src/store/authStore';

export default function TopicsScreen() {
  const router = useRouter();
  const { user, setSelectedTopics } = useAuthStore();
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const onContinue = async () => {
    if (selected.length === 0) {
      Alert.alert('Select a topic', 'Please choose at least one topic to continue.');
      return;
    }
    await setSelectedTopics(selected);
    router.push('/(onboarding)/reminder');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>
            Welcome, {user?.name?.split(' ')[0] ?? 'there'} 👋
          </Text>
          <Text style={styles.title}>What brings you to{'\n'}Silent Moon?</Text>
          <Text style={styles.subtitle}>
            Choose a topic to focus on. This helps us personalize{'\n'}your experience.
          </Text>
        </View>

        <View style={styles.grid}>
          {TOPICS.map((topic, i) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              selected={selected.includes(topic.id)}
              onPress={() => toggle(topic.id)}
              style={i % 2 !== 0 ? styles.rightCard : undefined}
            />
          ))}
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.continueBtn} onPress={onContinue} activeOpacity={0.85}>
            <Text style={styles.continueLabel}>CONTINUE</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/(onboarding)/reminder')}
            activeOpacity={0.7}
            style={styles.skipBtn}
          >
            <Text style={styles.skipLabel}>I'll explore on my own</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { paddingBottom: Spacing.xxl },
  header: {
    paddingHorizontal: Spacing.layout ?? 20,
    paddingTop: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  greeting: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  title: {
    ...Typography.h2,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
    lineHeight: 40,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.layout ?? 20,
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  rightCard: {
    // no extra style needed with flex: 1 and gap
  },
  actions: {
    paddingHorizontal: Spacing.layout ?? 20,
    gap: Spacing.md,
    alignItems: 'center',
  },
  continueBtn: {
    width: '100%',
    height: 63,
    borderRadius: Radius.pill,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueLabel: {
    ...Typography.label,
    color: Colors.textLight,
  },
  skipBtn: { paddingVertical: Spacing.sm },
  skipLabel: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
});
