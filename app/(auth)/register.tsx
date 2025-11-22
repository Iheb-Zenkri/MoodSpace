import { Colors, FontFamily, FontSizes, IconSizes, Layout } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function Register() {
  const router = useRouter();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validateAndContinue = () => {
    // Validation disabled for testing - remove `return` to enable
    // if (!name || !email || !password || !confirmPassword) {
    //   Alert.alert('Error', 'Please fill in all fields');
    //   return;
    // }
    // if (password !== confirmPassword) {
    //   Alert.alert('Error', 'Passwords do not match');
    //   return;
    // }
    // if (password.length < 6) {
    //   Alert.alert('Error', 'Password must be at least 6 characters');
    //   return;
    // }

    // Navigate to step 2 with user data
    router.push({
      pathname: '/(auth)/register-details',
      params: { name, email, password },
    });
  };

  return (
    <LinearGradient colors={['#FFE1B2', '#FFEED7', '#FFF9EF']} style={styles.container}>
      <SafeAreaView style={styles.content}>
          <View style={styles.stepIndicatorContainer}>
            <View style={[styles.stepConnector, styles.stepConnectorActive]} />
            <View style={styles.stepItem}>
              <View style={[styles.stepCircle, styles.stepCircleActive]}>
                <Text style={[styles.stepNumber, styles.stepNumberActive]}>1</Text>
              </View>
              <Text style={[styles.stepLabel, styles.stepLabelActive]}>Info</Text>
            </View>
            <View style={styles.stepConnector} />
            <View style={styles.stepItem}>
              <View style={styles.stepCircle}>
                <Text style={styles.stepNumber}>2</Text>
              </View>
              <Text style={styles.stepLabel}>Details</Text>
            </View>
            <View style={styles.stepConnector} />
          </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1, width: '100%' }}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>Create Account</Text>
              <Text style={styles.subtitle}>Join MoodSpace and start your journey!</Text>
            </View>

            {/* Form */}
            <View style={styles.formContainer}>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Full Name</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons name="person-outline" size={IconSizes.md} color={Colors.light.textSecondary} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your full name"
                    placeholderTextColor={Colors.light.textSecondary}
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="words"
                  />
                </View>
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Email</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons name="mail-outline" size={IconSizes.md} color={Colors.light.textSecondary} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your email"
                    placeholderTextColor={Colors.light.textSecondary}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Password</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons name="lock-closed-outline" size={IconSizes.md} color={Colors.light.textSecondary} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Create a password"
                    placeholderTextColor={Colors.light.textSecondary}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  <Pressable onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                    <Ionicons name={showPassword ? 'eye-outline' : 'eye-off-outline'} size={IconSizes.md} color={Colors.light.textSecondary} />
                  </Pressable>
                </View>
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Confirm Password</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons name="lock-closed-outline" size={IconSizes.md} color={Colors.light.textSecondary} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Confirm your password"
                    placeholderTextColor={Colors.light.textSecondary}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry={!showConfirmPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  <Pressable onPress={() => setShowConfirmPassword(!showConfirmPassword)} style={styles.eyeIcon}>
                    <Ionicons name={showConfirmPassword ? 'eye-outline' : 'eye-off-outline'} size={IconSizes.md} color={Colors.light.textSecondary} />
                  </Pressable>
                </View>
              </View>

              <Pressable
                style={({ pressed }) => [styles.nextButton, pressed && styles.buttonPressed]}
                onPress={validateAndContinue}
              >
                <Text style={styles.nextButtonText}>Next</Text>
                <Ionicons name="arrow-forward" size={IconSizes.md} color="#FFFFFF" />
              </Pressable>
            </View>

            {/* Login Link */}
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Already have an account? </Text>
              <Pressable onPress={() => router.push('/(auth)/login-credentials')} style={({ pressed }) => pressed && styles.buttonPressed}>
                <Text style={styles.loginLink}>Login</Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1 },
  stepIndicatorContainer: { flexDirection: 'row', justifyContent: 'center', paddingHorizontal: Layout.spacing.md,paddingBottom: Layout.spacing.md, marginTop: Layout.spacing.lg },
  stepItem: { alignItems: 'center', gap: Layout.spacing.xs },
  stepCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.light.tint,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.3,
  },
  stepCircleActive: { backgroundColor: Colors.light.tint, opacity: 1 },
  stepNumber: { fontSize: FontSizes.md, fontFamily: FontFamily.nunito.bold, color: Colors.light.text, opacity: 0.9 },
  stepNumberActive: { color: '#FFFFFF', opacity: 1 },
  stepLabel: { fontSize: FontSizes.xs, fontFamily: FontFamily.nunito.semiBold, color: Colors.light.textSecondary },
  stepLabelActive: { color: Colors.light.tint },
  stepConnector: {
    width: Layout.window.width * 0.20,
    height: 2,
    backgroundColor: Colors.light.tint,
    marginHorizontal: Layout.spacing.xs,
    marginTop: Layout.spacing.md,
    opacity: 0.3,
  },
  stepConnectorActive: { opacity: 1 },
  scrollContent: {
    flexGrow: 1,
    padding: Layout.spacing.md,
    paddingTop: Layout.spacing.sm,
    paddingBottom: Layout.spacing.xxl,
  },
  header: { alignItems: 'center', marginBottom: Layout.spacing.lg },
  title: { fontSize: FontSizes.display.md, color: Colors.light.text, fontFamily: FontFamily.nunito.extraBold, marginBottom: Layout.spacing.sm },
  subtitle: { fontSize: FontSizes.lg, color: Colors.light.textSecondary, fontFamily: FontFamily.nunito.semiBold, textAlign: 'center', paddingHorizontal: Layout.spacing.md },
  formContainer: { gap: Layout.spacing.lg, paddingHorizontal: Layout.spacing.sm },
  inputContainer: { gap: Layout.spacing.sm },
  label: { fontSize: FontSizes.md, color: Colors.light.text, fontFamily: FontFamily.nunito.semiBold, marginLeft: Layout.spacing.xs },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: Layout.borderRadius.lg,
    borderWidth: 2,
    borderColor: Colors.light.border,
    paddingHorizontal: Layout.spacing.md,
  },
  inputIcon: { marginRight: Layout.spacing.sm },
  input: { flex: 1, paddingVertical: Layout.spacing.md, fontSize: FontSizes.md, fontFamily: FontFamily.nunito.regular, color: Colors.light.text },
  eyeIcon: { padding: Layout.spacing.xs },
  nextButton: {
    flexDirection: 'row',
    backgroundColor: Colors.light.text,
    borderRadius: Layout.borderRadius.full,
    paddingVertical: Layout.spacing.md + 2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Layout.spacing.sm,
    marginTop: Layout.spacing.md,
  },
  nextButtonText: { fontSize: FontSizes.lg, fontFamily: FontFamily.nunito.bold, color: '#FFFFFF' },
  loginContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: Layout.spacing.md },
  loginText: { fontSize: FontSizes.md, color: Colors.light.textSecondary, fontFamily: FontFamily.nunito.regular },
  loginLink: { fontSize: FontSizes.md, color: Colors.light.tint, fontFamily: FontFamily.nunito.bold },
  buttonPressed: { opacity: 0.7 },
});