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
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  acceptedPolicy: z.boolean().refine((v) => v, 'You must accept the privacy policy'),
});
type FormData = z.infer<typeof schema>;

export default function SignUpScreen() {
  const router = useRouter();
  const signUp = useAuthStore((s) => s.signUp);
  const [policyChecked, setPolicyChecked] = React.useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { acceptedPolicy: false },
  });

  const onSubmit = async (data: FormData) => {
    try {
      await signUp(data.name, data.email, data.password);
      router.replace('/(onboarding)/topics');
    } catch {
      Alert.alert('Error', 'Something went wrong. Please try again.');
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
          {/* Decorative */}
          <View style={styles.topDecor}>
            <View style={styles.decorCircle1} />
            <View style={styles.decorCircle2} />
          </View>

          {/* Back */}
          <TouchableOpacity style={styles.back} onPress={() => router.back()} activeOpacity={0.7}>
            <View style={styles.backCircle}>
              <Ionicons name="arrow-back" size={20} color={Colors.textPrimary} />
            </View>
          </TouchableOpacity>

          <Text style={styles.title}>Create your account</Text>

          {/* Social */}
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

          <Text style={styles.divider}>OR SIGN UP WITH EMAIL</Text>

          {/* Form */}
          <View style={styles.form}>
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, value } }) => (
                <FormInput
                  placeholder="Name"
                  onChangeText={onChange}
                  value={value}
                  autoCapitalize="words"
                  error={errors.name?.message}
                  isValid={!errors.name && !!value && value.length >= 2}
                />
              )}
            />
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

          {/* Privacy policy */}
          <View style={styles.policyRow}>
            <TouchableOpacity
              style={[styles.checkbox, policyChecked && styles.checkboxChecked]}
              onPress={() => {
                const next = !policyChecked;
                setPolicyChecked(next);
                setValue('acceptedPolicy', next);
              }}
              activeOpacity={0.7}
            >
              {policyChecked && <Ionicons name="checkmark" size={16} color={Colors.textWhite} />}
            </TouchableOpacity>
            <Text style={styles.policyText}>
              <Text style={styles.policyGray}>I have read the </Text>
              <Text
                style={styles.policyLink}
                onPress={() => Alert.alert('Privacy Policy', 'Privacy policy content here.')}
              >
                Privacy Policy
              </Text>
            </Text>
          </View>
          {errors.acceptedPolicy && (
            <Text style={styles.policyError}>{errors.acceptedPolicy.message}</Text>
          )}

          <Button
            label="GET STARTED"
            onPress={handleSubmit(onSubmit)}
            loading={isSubmitting}
            style={styles.submitBtn}
          />

          <TouchableOpacity
            onPress={() => router.push('/(auth)/sign-in')}
            activeOpacity={0.7}
            style={styles.bottomLink}
          >
            <Text style={styles.bottomText}>
              <Text style={styles.bottomGray}>ALREADY HAVE AN ACCOUNT? </Text>
              <Text style={styles.bottomAccent}>LOG IN</Text>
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
  fbIcon: { color: Colors.textLight, fontSize: 18, fontWeight: '700' },
  googleIcon: { color: Colors.primaryDark, fontSize: 16, fontWeight: '700' },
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
  policyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.layout ?? 20,
    marginBottom: Spacing.xs,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: Radius.sm,
    borderWidth: 2,
    borderColor: Colors.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  policyText: { ...Typography.bodySmall },
  policyGray: { color: Colors.textSecondary },
  policyLink: { color: Colors.primaryDark },
  policyError: {
    ...Typography.caption,
    color: Colors.accent,
    paddingHorizontal: Spacing.layout ?? 20,
    marginBottom: Spacing.sm,
  },
  submitBtn: {
    marginHorizontal: Spacing.layout ?? 20,
    marginTop: Spacing.md,
    marginBottom: Spacing.lg,
  },
  bottomLink: { alignItems: 'center' },
  bottomText: { ...Typography.label, fontSize: 13 },
  bottomGray: { color: Colors.textSecondary },
  bottomAccent: { color: Colors.primary },
});
