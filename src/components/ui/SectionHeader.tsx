import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { Spacing } from '../../constants/spacing';

interface SectionHeaderProps {
  title: string;
  onSeeAll?: () => void;
  dark?: boolean;
  style?: ViewStyle;
}

export function SectionHeader({ title, onSeeAll, dark, style }: SectionHeaderProps) {
  return (
    <View style={[styles.row, style]}>
      <Text style={[styles.title, dark && styles.titleDark]}>{title}</Text>
      {onSeeAll && (
        <TouchableOpacity onPress={onSeeAll} activeOpacity={0.7}>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.layout ?? 20,
  },
  title: {
    ...Typography.h4,
    color: Colors.textPrimary,
  },
  titleDark: {
    color: Colors.textWhite,
  },
  seeAll: {
    ...Typography.bodySmall,
    color: Colors.primary,
  },
});
