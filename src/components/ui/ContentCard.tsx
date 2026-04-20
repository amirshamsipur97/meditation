import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ContentItem } from '../../types';
import { Colors } from '../../constants/colors';
import { Radius, Spacing } from '../../constants/spacing';
import { Typography } from '../../constants/typography';
import { formatDuration } from '../../utils/time';

interface ContentCardProps {
  item: ContentItem;
  onPress: () => void;
  variant?: 'default' | 'wide' | 'featured';
  dark?: boolean;
  style?: ViewStyle;
}

export function ContentCard({ item, onPress, variant = 'default', dark, style }: ContentCardProps) {
  if (variant === 'featured') {
    return (
      <TouchableOpacity
        style={[styles.featured, { backgroundColor: item.imageColor }, style]}
        onPress={onPress}
        activeOpacity={0.85}
      >
        <Text style={styles.featuredEmoji}>{item.imageEmoji}</Text>
        <View style={styles.featuredInfo}>
          <Text style={styles.featuredSubtitle}>{item.subtitle}</Text>
          <Text style={styles.featuredTitle}>{item.title}</Text>
          <Text style={styles.featuredDuration}>{formatDuration(item.duration)}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  if (variant === 'wide') {
    return (
      <TouchableOpacity
        style={[styles.wide, dark && styles.wideDark, style]}
        onPress={onPress}
        activeOpacity={0.85}
      >
        <View style={[styles.wideImage, { backgroundColor: item.imageColor }]}>
          <Text style={styles.wideEmoji}>{item.imageEmoji}</Text>
        </View>
        <View style={styles.wideInfo}>
          <Text style={[styles.wideSubtitle, dark && styles.darkSubtitle]}>{item.subtitle}</Text>
          <Text style={[styles.wideTitle, dark && styles.darkTitle]}>{item.title}</Text>
          <Text style={[styles.wideDuration, dark && styles.darkDuration]}>
            {formatDuration(item.duration)}
          </Text>
        </View>
        <Ionicons
          name="play-circle-outline"
          size={36}
          color={dark ? Colors.primary : Colors.primary}
        />
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.card, dark && styles.cardDark, style]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={[styles.cardImage, { backgroundColor: item.imageColor }]}>
        <Text style={styles.cardEmoji}>{item.imageEmoji}</Text>
      </View>
      <Text style={[styles.cardSubtitle, dark && styles.darkSubtitle]}>{item.subtitle}</Text>
      <Text style={[styles.cardTitle, dark && styles.darkTitle]} numberOfLines={2}>
        {item.title}
      </Text>
      <Text style={[styles.cardDuration, dark && styles.darkDuration]}>
        {formatDuration(item.duration)}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 150,
    backgroundColor: Colors.background,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardDark: {
    backgroundColor: Colors.sleepCard,
  },
  cardImage: {
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardEmoji: {
    fontSize: 36,
  },
  cardSubtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
    paddingHorizontal: Spacing.sm,
    paddingTop: Spacing.sm,
    letterSpacing: 1,
  },
  cardTitle: {
    ...Typography.bodySmall,
    fontWeight: '600',
    color: Colors.textPrimary,
    paddingHorizontal: Spacing.sm,
    paddingTop: 2,
  },
  cardDuration: {
    ...Typography.caption,
    color: Colors.textSecondary,
    paddingHorizontal: Spacing.sm,
    paddingBottom: Spacing.sm,
    paddingTop: 2,
  },
  darkTitle: { color: Colors.sleepText },
  darkSubtitle: { color: Colors.textSecondary },
  darkDuration: { color: Colors.textSecondary },

  // Wide variant
  wide: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: Radius.lg,
    padding: Spacing.sm,
    marginBottom: Spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
    gap: Spacing.sm,
  },
  wideDark: {
    backgroundColor: Colors.sleepCard,
  },
  wideImage: {
    width: 64,
    height: 64,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wideEmoji: {
    fontSize: 26,
  },
  wideInfo: {
    flex: 1,
  },
  wideSubtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
    letterSpacing: 1,
  },
  wideTitle: {
    ...Typography.bodySmall,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  wideDuration: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },

  // Featured variant
  featured: {
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    minHeight: 120,
  },
  featuredEmoji: {
    fontSize: 48,
  },
  featuredInfo: {
    flex: 1,
  },
  featuredSubtitle: {
    ...Typography.caption,
    color: 'rgba(255,255,255,0.8)',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  featuredTitle: {
    ...Typography.h3,
    color: Colors.textWhite,
    marginTop: 2,
  },
  featuredDuration: {
    ...Typography.caption,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
});
