import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Topic } from '../../types';
import { Radius, Spacing } from '../../constants/spacing';
import { Typography } from '../../constants/typography';
import { Colors } from '../../constants/colors';

interface TopicCardProps {
  topic: Topic;
  selected?: boolean;
  onPress: () => void;
  style?: ViewStyle;
}

export function TopicCard({ topic, selected, onPress, style }: TopicCardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: topic.backgroundColor }, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.emoji}>{topic.icon}</Text>
      <Text style={[styles.label, { color: topic.textColor }]}>{topic.label}</Text>
      {selected && (
        <View style={styles.checkBadge}>
          <Ionicons name="checkmark" size={14} color={Colors.textWhite} />
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.lg,
    padding: Spacing.md,
    flex: 1,
    minHeight: 100,
    justifyContent: 'space-between',
    position: 'relative',
  },
  emoji: {
    fontSize: 28,
  },
  label: {
    ...Typography.bodySmall,
    fontWeight: '600',
    marginTop: Spacing.sm,
    flexWrap: 'wrap',
  },
  checkBadge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
