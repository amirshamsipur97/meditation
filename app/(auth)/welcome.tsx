import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Colors } from '../../src/constants/colors';
import { Typography } from '../../src/constants/typography';
import { Spacing, Radius } from '../../src/constants/spacing';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={[]}>
      <StatusBar style="dark" />

      {/* Hero background */}
      <LinearGradient
        colors={['#F5F2EB', '#EDE8E0', '#F0EDE6']}
        style={styles.hero}
      >
        {/* Decorative wave */}
        <View style={styles.waveContainer}>
          <View style={styles.wave} />
        </View>

        {/* Illustration placeholder */}
        <View style={styles.illustration}>
          <Text style={styles.illustrationEmoji}>🧘‍♀️</Text>
          <View style={styles.illustrationAccents}>
            <Text style={[styles.accent, { top: -20, left: 10 }]}>🌿</Text>
            <Text style={[styles.accent, { top: 20, right: -10 }]}>💡</Text>
            <Text style={[styles.accent, { bottom: 0, left: -20 }]}>🪴</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Content */}
      <View style={styles.content}>
        {/* Logo */}
        <View style={styles.logo}>
          <Text style={styles.logoEmoji}>🌙</Text>
          <View style={styles.logoTextRow}>
            <Text style={styles.logoText}>Silent</Text>
            <Text style={styles.logoText}>  Moon</Text>
          </View>
        </View>

        <View style={styles.textBlock}>
          <Text style={styles.heading}>We are what{'\n'}we do</Text>
          <Text style={styles.subheading}>
            Thousands of people are using Silent Moon{'\n'}for small meditations
          </Text>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.signUpBtn}
            onPress={() => router.push('/(auth)/sign-up')}
            activeOpacity={0.85}
          >
            <Text style={styles.signUpLabel}>SIGN UP</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/(auth)/sign-in')}
            activeOpacity={0.7}
          >
            <Text style={styles.loginText}>
              <Text style={styles.loginGray}>ALREADY HAVE AN ACCOUNT? </Text>
              <Text style={styles.loginAccent}>LOG IN</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F5F2EB',
  },
  hero: {
    height: height * 0.52,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  waveContainer: {
    position: 'absolute',
    bottom: -1,
    left: 0,
    right: 0,
    height: 60,
  },
  wave: {
    flex: 1,
    backgroundColor: Colors.background,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  },
  illustration: {
    alignItems: 'center',
    justifyContent: 'center',
    width: width * 0.65,
    height: width * 0.65,
    position: 'relative',
  },
  illustrationEmoji: {
    fontSize: 120,
  },
  illustrationAccents: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  accent: {
    position: 'absolute',
    fontSize: 28,
  },

  content: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.layout ?? 20,
    paddingTop: Spacing.lg,
    alignItems: 'center',
  },
  logo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.xs,
  },
  logoEmoji: {
    fontSize: 24,
  },
  logoTextRow: {
    flexDirection: 'row',
  },
  logoText: {
    ...Typography.label,
    fontSize: 16,
    letterSpacing: 3.84,
    color: Colors.textPrimary,
  },
  textBlock: {
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  heading: {
    ...Typography.h2,
    color: Colors.textPrimary,
    textAlign: 'center',
    lineHeight: 40,
  },
  subheading: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 26,
  },
  actions: {
    width: '100%',
    gap: Spacing.lg,
    alignItems: 'center',
  },
  signUpBtn: {
    width: '100%',
    height: 63,
    borderRadius: Radius.pill,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signUpLabel: {
    ...Typography.label,
    color: Colors.textLight,
  },
  loginText: {
    ...Typography.label,
    fontSize: 13,
  },
  loginGray: {
    color: Colors.textSecondary,
  },
  loginAccent: {
    color: Colors.primary,
  },
});
