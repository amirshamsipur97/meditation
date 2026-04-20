import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../src/constants/colors';
import { Typography } from '../../src/constants/typography';
import { Spacing, Radius } from '../../src/constants/spacing';
import { Button } from '../../src/components/ui/Button';
import { FormInput } from '../../src/components/ui/FormInput';
import { useAuthStore } from '../../src/store/authStore';

const schema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
type FormData = z.infer<typeof schema>;

export default function SignInScreen() {
  const router = useRouter();
  const signIn = useAuthStore((s) => s.signIn);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    try {
      await signIn(data.email, data.password);
      router.replace('/(main)/home');
    } catch {
      Alert.alert('Error', 'Invalid credentials. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Decorative top shapes */}
          <View style={styles.topDecor}>
            <View style={styles.decorCircle1} />
            <View style={styles.decorCircle2} />
          </View>

          {/* Back button */}
          <TouchableOpacity style={styles.back} onPress={() => router.back()} activeOpacity={0.7}>
            <View style={styles.backCircle}>
              <Ionicons name="arrow-back" size={20} color={Colors.textPrimary} />
            </View>
          </TouchableOpacity>

          <Text style={styles.title}>Welcome Back!</Text>

          {/* Social buttons */}
          <View style={styles.socialSection}>
            <Button
              label="CONTINUE WITH FACEBOOK"
              onPress={() => Alert.alert('Facebook', 'Social login is a mock UI action.')}
              variant="facebook"
              icon={<Text style={styles.fbIcon}>f</Text>}
            />
            <Button
              label="CONTINUE WITH GOOGLE"
              onPress={() => Alert.alert('Google', 'Social login is a mock UI action.')}
              variant="google"
              icon={<Text style={styles.googleIcon}>G</Text>}
            />
          </View>

          <Text style={styles.divider}>OR LOG IN WITH EMAIL</Text>

          {/* Form */}
          <View style={styles.form}>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <FormInput
                  placeholder="Email address"
                  onChangeText={onChange}
                  value={value}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  error={errors.email?.message}
                  isValid={!errors.email && !!value}
                />
              )}
            />
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, value } }) => (
                <FormInput
                  placeholder="Password"
                  onChangeText={onChange}
                  value={value}
                  isPassword
                  error={errors.password?.message}
                />
              )}
            />
          </View>

          <Button
            label="LOG IN"
            onPress={handleSubmit(onSubmit)}
            loading={isSubmitting}
            style={styles.submitBtn}
          />

          <TouchableOpacity
            onPress={() => Alert.alert('Forgot Password', 'Password reset flow coming soon.')}
            activeOpacity={0.7}
            style={styles.forgotBtn}
          >
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/(auth)/sign-up')}
            activeOpacity={0.7}
            style={styles.bottomLink}
          >
            <Text style={styles.bottomText}>
              <Text style={styles.bottomGray}>DON'T HAVE AN ACCOUNT? </Text>
              <Text style={styles.bottomAccent}>SIGN UP</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { paddingBottom: Spacing.xxl },
  topDecor: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: 200,
    overflow: 'hidden',
    pointerEvents: 'none',
  },
  decorCircle1: {
    position: 'absolute',
    top: -80,
    left: -60,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: Colors.primaryLight,
    opacity: 0.5,
    transform: [{ rotate: '-20deg' }],
  },
  decorCircle2: {
    position: 'absolute',
    top: -100,
    right: -80,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: Colors.primaryLight,
    opacity: 0.3,
  },
  back: { margin: Spacing.layout ?? 20, alignSelf: 'flex-start' },
  backCircle: {
    width: 50,
    height: 50,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...Typography.h2,
    color: Colors.textPrimary,
    paddingHorizontal: Spacing.layout ?? 20,
    marginBottom: Spacing.xl,
  },
  socialSection: {
    paddingHorizontal: Spacing.layout ?? 20,
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  fbIcon: {
    color: Colors.textLight,
    fontSize: 18,
    fontWeight: '700',
  },
  googleIcon: {
    color: Colors.primaryDark,
    fontSize: 16,
    fontWeight: '700',
  },
  divider: {
    ...Typography.label,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  form: {
    paddingHorizontal: Spacing.layout ?? 20,
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  submitBtn: {
    marginHorizontal: Spacing.layout ?? 20,
    marginBottom: Spacing.md,
  },
  forgotBtn: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  forgotText: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  bottomLink: { alignItems: 'center' },
  bottomText: { ...Typography.label, fontSize: 13 },
  bottomGray: { color: Colors.textSecondary },
  bottomAccent: { color: Colors.primary },
});
