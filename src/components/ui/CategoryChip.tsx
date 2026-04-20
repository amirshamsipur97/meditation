import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../../constants/colors';
import { Radius, Spacing } from '../../constants/spacing';
import { Typography } from '../../constants/typography';

interface CategoryChipProps {
  label: string;
  selected?: boolean;
  onPress: () => void;
  dark?: boolean;
  style?: ViewStyle;
}

export function CategoryChip({ label, selected, onPress, dark, style }: CategoryChipProps) {
  return (
    <TouchableOpacity
      style={[
        styles.chip,
        selected && styles.chipSelected,
        dark && styles.chipDark,
        dark && selected && styles.chipDarkSelected,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text
        style={[
          styles.label,
          selected && styles.labelSelected,
          dark && styles.labelDark,
          dark && selected && styles.labelDarkSelected,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipDark: {
    backgroundColor: Colors.sleepSurface,
    borderColor: Colors.sleepSurface,
  },
  chipDarkSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  label: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  labelSelected: {
    color: Colors.textWhite,
  },
  labelDark: {
    color: Colors.sleepText,
  },
  labelDarkSelected: {
    color: Colors.textWhite,
  },
});
