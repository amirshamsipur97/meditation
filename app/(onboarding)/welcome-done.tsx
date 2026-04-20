import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../src/constants/colors';
import { Typography } from '../../src/constants/typography';
import { Spacing, Radius } from '../../src/constants/spacing';
import { useAuthStore } from '../../src/store/authStore';

export default function WelcomeDoneScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);

  return (
    <SafeAreaView style={styles.safe} edges={[]}>
      <StatusBar style="light" />
      <LinearGradient colors={['#8E97FD', '#5D66E8', '#3A44CE']} style={styles.gradient}>
        <View style={styles.content}>
          <Text style={styles.moonEmoji}>🌙</Text>
          <Text style={styles.hi}>Hi {user?.name?.split(' ')[0] ?? 'there'},</Text>
          <Text style={styles.title}>Welcome to{'\n'}Silent Moon</Text>
          <Text style={styles.subtitle}>
            Your mindfulness journey starts now.{'\n'}
            Let's take a breath together.
          </Text>

          <View style={styles.dots}>
            {[0, 1, 2].map((i) => (
              <View key={i} style={[styles.dot, i === 1 && styles.dotActive]} />
            ))}
          </View>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => router.replace('/(main)/home')}
            activeOpacity={0.85}
          >
            <Text style={styles.btnLabel}>GET STARTED</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  gradient: { flex: 1 },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
  },
  moonEmoji: { fontSize: 72, marginBottom: Spacing.md },
  hi: { ...Typography.body, color: 'rgba(255,255,255,0.8)' },
  title: {
    ...Typography.h1,
    color: Colors.textWhite,
    textAlign: 'center',
    lineHeight: 44,
  },
  subtitle: {
    ...Typography.body,
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'center',
    lineHeight: 26,
  },
  dots: { flexDirection: 'row', gap: Spacing.xs, marginVertical: Spacing.md },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  dotActive: { backgroundColor: Colors.textWhite, width: 20 },
  btn: {
    width: '100%',
    height: 63,
    borderRadius: Radius.pill,
    backgroundColor: Colors.textWhite,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.lg,
  },
  btnLabel: { ...Typography.label, color: Colors.primary },
});
