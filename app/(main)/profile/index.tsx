import React from 'react';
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
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../../src/constants/colors';
import { Typography } from '../../../src/constants/typography';
import { Spacing, Radius } from '../../../src/constants/spacing';
import { useAuthStore } from '../../../src/store/authStore';
import { useContentStore } from '../../../src/store/contentStore';
import { TOPICS } from '../../../src/data/topics';
import { MEDITATIONS } from '../../../src/data/meditations';
import { SLEEP_CONTENT } from '../../../src/data/sleep';
import { MUSIC_CONTENT } from '../../../src/data/music';
import { formatTime } from '../../../src/utils/time';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, signOut, selectedTopics, reminderSettings } = useAuthStore();
  const { favoriteIds } = useContentStore();

  const allContent = [...MEDITATIONS, ...SLEEP_CONTENT, ...MUSIC_CONTENT];
  const favorites = allContent.filter((c) => favoriteIds.includes(c.id));
  const selectedTopicObjects = TOPICS.filter((t) => selectedTopics.includes(t.id));

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await signOut();
          router.replace('/(auth)/welcome');
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar style="dark" />

      {/* Avatar / Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.name?.charAt(0).toUpperCase() ?? '?'}
          </Text>
        </View>
        <Text style={styles.name}>{user?.name ?? 'User'}</Text>
        <Text style={styles.email}>{user?.email ?? ''}</Text>
        <TouchableOpacity style={styles.editBtn} activeOpacity={0.7}>
          <Text style={styles.editLabel}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Stats row */}
      <View style={styles.statsRow}>
        {[
          { label: 'Favorites', value: favoriteIds.length.toString() },
          { label: 'Interests', value: selectedTopics.length.toString() },
          { label: 'Days Active', value: '1' },
        ].map((s) => (
          <View key={s.label} style={styles.statItem}>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Interests */}
      {selectedTopicObjects.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Interests</Text>
          <View style={styles.topicsRow}>
            {selectedTopicObjects.map((t) => (
              <View key={t.id} style={[styles.topicChip, { backgroundColor: t.backgroundColor }]}>
                <Text style={styles.topicEmoji}>{t.icon}</Text>
                <Text style={[styles.topicLabel, { color: t.textColor }]}>{t.label}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Reminder */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Daily Reminder</Text>
        <View style={styles.reminderCard}>
          <Ionicons name="alarm-outline" size={22} color={Colors.primary} />
          <View style={styles.reminderInfo}>
            <Text style={styles.reminderTime}>
              {reminderSettings.enabled
                ? formatTime(reminderSettings.time)
                : 'Not set'}
            </Text>
            {reminderSettings.enabled && (
              <Text style={styles.reminderDays}>
                {reminderSettings.days.map((d) => d.charAt(0).toUpperCase() + d.slice(1)).join(', ')}
              </Text>
            )}
          </View>
          <TouchableOpacity
            onPress={() => router.push('/(onboarding)/reminder')}
            activeOpacity={0.7}
          >
            <Text style={styles.editLink}>Edit</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Favorites */}
      {favorites.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Favorites ({favorites.length})</Text>
          {favorites.slice(0, 4).map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.favItem}
              onPress={() => router.push(`/course/${item.id}`)}
              activeOpacity={0.8}
            >
              <View style={[styles.favImage, { backgroundColor: item.imageColor }]}>
                <Text style={styles.favEmoji}>{item.imageEmoji}</Text>
              </View>
              <View style={styles.favInfo}>
                <Text style={styles.favSubtitle}>{item.subtitle}</Text>
                <Text style={styles.favTitle}>{item.title}</Text>
              </View>
              <Ionicons name="heart" size={20} color={Colors.accent} />
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Menu items */}
      <View style={styles.section}>
        {[
          { icon: 'settings-outline', label: 'Settings' },
          { icon: 'help-circle-outline', label: 'Help & Support' },
          { icon: 'shield-outline', label: 'Privacy Policy' },
        ].map((item) => (
          <TouchableOpacity key={item.label} style={styles.menuItem} activeOpacity={0.7}>
            <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={22} color={Colors.textSecondary} />
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.border} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Sign out */}
      <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut} activeOpacity={0.8}>
        <Ionicons name="log-out-outline" size={20} color={Colors.accent} />
        <Text style={styles.signOutLabel}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { paddingBottom: 40 },
  profileHeader: {
    alignItems: 'center',
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.layout ?? 20,
    gap: Spacing.xs,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  avatarText: { ...Typography.h1, color: Colors.textWhite, fontSize: 36 },
  name: { ...Typography.h3, color: Colors.textPrimary },
  email: { ...Typography.body, color: Colors.textSecondary },
  editBtn: {
    marginTop: Spacing.xs,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  editLabel: { ...Typography.label, color: Colors.primary, fontSize: 12 },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: Spacing.layout ?? 20,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.xl,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { ...Typography.h3, color: Colors.primary },
  statLabel: { ...Typography.caption, color: Colors.textSecondary },
  section: { paddingHorizontal: Spacing.layout ?? 20, marginBottom: Spacing.xl },
  sectionTitle: { ...Typography.h4, color: Colors.textPrimary, marginBottom: Spacing.md },
  topicsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  topicChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
    gap: 4,
  },
  topicEmoji: { fontSize: 14 },
  topicLabel: { ...Typography.caption, fontWeight: '600' },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  reminderInfo: { flex: 1 },
  reminderTime: { ...Typography.h4, color: Colors.textPrimary },
  reminderDays: { ...Typography.caption, color: Colors.textSecondary, marginTop: 2 },
  editLink: { ...Typography.bodySmall, color: Colors.primary, fontWeight: '600' },
  favItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.sm,
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  favImage: {
    width: 52,
    height: 52,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  favEmoji: { fontSize: 22 },
  favInfo: { flex: 1 },
  favSubtitle: { ...Typography.caption, color: Colors.textSecondary },
  favTitle: { ...Typography.bodySmall, fontWeight: '600', color: Colors.textPrimary },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.md,
  },
  menuLabel: { ...Typography.body, color: Colors.textPrimary, flex: 1 },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: Spacing.layout ?? 20,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
    borderRadius: Radius.lg,
    backgroundColor: '#FFF0EE',
  },
  signOutLabel: { ...Typography.label, color: Colors.accent },
});
