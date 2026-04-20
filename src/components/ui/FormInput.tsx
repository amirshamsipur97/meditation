import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Radius, Spacing } from '../../constants/spacing';
import { Typography } from '../../constants/typography';

interface FormInputProps extends TextInputProps {
  error?: string;
  containerStyle?: ViewStyle;
  isPassword?: boolean;
  isValid?: boolean;
}

export function FormInput({
  error,
  containerStyle,
  isPassword,
  isValid,
  ...props
}: FormInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={[styles.inputRow, error && styles.inputError]}>
        <TextInput
          {...props}
          secureTextEntry={isPassword && !showPassword}
          style={[styles.input, props.style]}
          placeholderTextColor={Colors.textSecondary}
          autoCapitalize={isPassword ? 'none' : props.autoCapitalize}
        />
        {isPassword && (
          <TouchableOpacity onPress={() => setShowPassword((v) => !v)} style={styles.icon}>
            <Ionicons
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={Colors.textSecondary}
            />
          </TouchableOpacity>
        )}
        {isValid && !isPassword && (
          <View style={styles.icon}>
            <Ionicons name="checkmark" size={20} color={Colors.accentGreen} />
          </View>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 4,
  },
  inputRow: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    height: 63,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md + 4,
  },
  inputError: {
    borderWidth: 1,
    borderColor: Colors.accent,
  },
  input: {
    flex: 1,
    ...Typography.body,
    color: Colors.textPrimary,
  },
  icon: {
    paddingLeft: Spacing.sm,
  },
  errorText: {
    ...Typography.caption,
    color: Colors.accent,
    paddingLeft: Spacing.sm,
  },
});
