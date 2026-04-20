import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../src/constants/colors';
import { Typography } from '../../src/constants/typography';
import { Spacing, Radius } from '../../src/constants/spacing';
import { useAuthStore } from '../../src/store/authStore';
import { DayOfWeek } from '../../src/types';
import { formatTime } from '../../src/utils/time';

const DAYS: { id: DayOfWeek; label: string }[] = [
  { id: 'sun', label: 'Su' },
  { id: 'mon', label: 'Mo' },
  { id: 'tue', label: 'Tu' },
  { id: 'wed', label: 'We' },
  { id: 'thu', label: 'Th' },
  { id: 'fri', label: 'Fr' },
  { id: 'sat', label: 'Sa' },
];

const HOURS = Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0'));
const MINUTES = ['00', '15', '30', '45'];
const PERIODS = ['AM', 'PM'];

export default function ReminderScreen() {
  const router = useRouter();
  const { setReminderSettings, completeOnboarding } = useAuthStore();
  const [selectedDays, setSelectedDays] = useState<DayOfWeek[]>(['mon', 'wed', 'fri']);
  const [hour, setHour] = useState('08');
  const [minute, setMinute] = useState('00');
  const [period, setPeriod] = useState<'AM' | 'PM'>('AM');

  const toggleDay = (day: DayOfWeek) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const getTimeString = () => {
    let h = parseInt(hour);
    if (period === 'PM' && h < 12) h += 12;
    if (period === 'AM' && h === 12) h = 0;
    return `${h.toString().padStart(2, '0')}:${minute}`;
  };

  const onSave = async () => {
    await setReminderSettings({
      enabled: true,
      time: getTimeString(),
      days: selectedDays,
    });
    await completeOnboarding();
    router.replace('/(onboarding)/welcome-done');
  };

  const onSkip = async () => {
    await completeOnboarding();
    router.replace('/(onboarding)/welcome-done');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.emoji}>⏰</Text>
          <Text style={styles.title}>Set Your Daily{'\n'}Reminder</Text>
          <Text style={styles.subtitle}>
            We'll remind you to take a moment for yourself each day.
          </Text>
        </View>

        {/* Time Picker */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>REMINDER TIME</Text>
          <Text style={styles.timeDisplay}>
            {formatTime(`${parseInt(hour)}:${minute}`)}
          </Text>

          <View style={styles.pickerRow}>
            {/* Hour */}
            <View style={styles.pickerCol}>
              <Text style={styles.pickerTitle}>Hour</Text>
              <ScrollView style={styles.pickerScroll} showsVerticalScrollIndicator={false} nestedScrollEnabled>
                {HOURS.map((h) => (
                  <TouchableOpacity
                    key={h}
                    style={[styles.pickerItem, hour === h && styles.pickerItemSelected]}
                    onPress={() => setHour(h)}
                  >
                    <Text style={[styles.pickerItemText, hour === h && styles.pickerItemTextSelected]}>
                      {h}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <Text style={styles.pickerSep}>:</Text>

            {/* Minute */}
            <View style={styles.pickerCol}>
              <Text style={styles.pickerTitle}>Min</Text>
              <ScrollView style={styles.pickerScroll} showsVerticalScrollIndicator={false} nestedScrollEnabled>
                {MINUTES.map((m) => (
                  <TouchableOpacity
                    key={m}
                    style={[styles.pickerItem, minute === m && styles.pickerItemSelected]}
                    onPress={() => setMinute(m)}
                  >
                    <Text style={[styles.pickerItemText, minute === m && styles.pickerItemTextSelected]}>
                      {m}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* AM/PM */}
            <View style={styles.pickerCol}>
              <Text style={styles.pickerTitle}> </Text>
              {PERIODS.map((p) => (
                <TouchableOpacity
                  key={p}
                  style={[styles.pickerItem, period === p && styles.pickerItemSelected]}
                  onPress={() => setPeriod(p as 'AM' | 'PM')}
                >
                  <Text style={[styles.pickerItemText, period === p && styles.pickerItemTextSelected]}>
                    {p}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Day Picker */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>REPEAT ON</Text>
          <View style={styles.daysRow}>
            {DAYS.map(({ id, label }) => (
              <TouchableOpacity
                key={id}
                style={[styles.dayChip, selectedDays.includes(id) && styles.dayChipSelected]}
                onPress={() => toggleDay(id)}
                activeOpacity={0.7}
              >
                <Text style={[styles.dayLabel, selectedDays.includes(id) && styles.dayLabelSelected]}>
                  {label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.saveBtn} onPress={onSave} activeOpacity={0.85}>
            <Text style={styles.saveLabel}>SAVE REMINDER</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onSkip} activeOpacity={0.7} style={styles.skipBtn}>
            <Text style={styles.skipLabel}>NO THANKS</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: Spacing.layout ?? 20, paddingBottom: Spacing.xxl },
  header: { alignItems: 'center', marginBottom: Spacing.xl },
  emoji: { fontSize: 56, marginBottom: Spacing.md },
  title: { ...Typography.h2, color: Colors.textPrimary, textAlign: 'center', lineHeight: 40, marginBottom: Spacing.sm },
  subtitle: { ...Typography.body, color: Colors.textSecondary, textAlign: 'center', lineHeight: 24 },

  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  cardLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    letterSpacing: 1.5,
    marginBottom: Spacing.sm,
  },
  timeDisplay: {
    ...Typography.h1,
    color: Colors.primary,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  pickerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.sm },
  pickerCol: { alignItems: 'center', flex: 1 },
  pickerTitle: { ...Typography.caption, color: Colors.textSecondary, marginBottom: Spacing.xs },
  pickerScroll: { maxHeight: 160 },
  pickerItem: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    alignItems: 'center',
    marginBottom: 4,
  },
  pickerItemSelected: { backgroundColor: Colors.primary },
  pickerItemText: { ...Typography.h4, color: Colors.textPrimary },
  pickerItemTextSelected: { color: Colors.textWhite },
  pickerSep: { ...Typography.h2, color: Colors.textSecondary, paddingTop: Spacing.xl },

  daysRow: { flexDirection: 'row', gap: Spacing.xs, flexWrap: 'wrap' },
  dayChip: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dayChipSelected: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  dayLabel: { ...Typography.caption, color: Colors.textSecondary, fontWeight: '600' },
  dayLabelSelected: { color: Colors.textWhite },

  actions: { gap: Spacing.md, alignItems: 'center', marginTop: Spacing.md },
  saveBtn: {
    width: '100%',
    height: 63,
    borderRadius: Radius.pill,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveLabel: { ...Typography.label, color: Colors.textLight },
  skipBtn: { paddingVertical: Spacing.sm },
  skipLabel: { ...Typography.label, color: Colors.textSecondary },
});
