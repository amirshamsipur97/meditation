import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Spacing } from '../../constants/spacing';
import { Typography } from '../../constants/typography';
import { formatDuration } from '../../utils/time';

interface AudioControlsProps {
  isPlaying: boolean;
  isLoading: boolean;
  position: number;
  duration: number;
  onPlayPause: () => void;
  onSkipBack: () => void;
  onSkipForward: () => void;
  onSeek: (value: number) => void;
  dark?: boolean;
}

export function AudioControls({
  isPlaying,
  isLoading,
  position,
  duration,
  onPlayPause,
  onSkipBack,
  onSkipForward,
  onSeek,
  dark,
}: AudioControlsProps) {
  const textColor = dark ? Colors.sleepText : Colors.textPrimary;
  const mutedColor = dark ? 'rgba(232,232,240,0.5)' : Colors.textSecondary;

  return (
    <View style={styles.container}>
      <View style={styles.sliderRow}>
        <Text style={[styles.time, { color: mutedColor }]}>{formatDuration(position)}</Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={duration || 1}
          value={position}
          onSlidingComplete={onSeek}
          minimumTrackTintColor={Colors.primary}
          maximumTrackTintColor={dark ? 'rgba(255,255,255,0.2)' : Colors.border}
          thumbTintColor={Colors.primary}
        />
        <Text style={[styles.time, { color: mutedColor }]}>{formatDuration(duration)}</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity onPress={onSkipBack} style={styles.skipBtn} activeOpacity={0.7}>
          <Ionicons name="play-back" size={28} color={textColor} />
          <Text style={[styles.skipLabel, { color: mutedColor }]}>15</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onPlayPause} style={styles.playBtn} activeOpacity={0.85}>
          {isLoading ? (
            <ActivityIndicator color={Colors.textWhite} size="large" />
          ) : (
            <Ionicons
              name={isPlaying ? 'pause' : 'play'}
              size={32}
              color={Colors.textWhite}
            />
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={onSkipForward} style={styles.skipBtn} activeOpacity={0.7}>
          <Ionicons name="play-forward" size={28} color={textColor} />
          <Text style={[styles.skipLabel, { color: mutedColor }]}>15</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.lg,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  slider: {
    flex: 1,
    height: 40,
  },
  time: {
    ...Typography.caption,
    minWidth: 36,
    textAlign: 'center',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xl,
  },
  skipBtn: {
    alignItems: 'center',
    gap: 2,
  },
  skipLabel: {
    ...Typography.caption,
    fontSize: 10,
  },
  playBtn: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
});
