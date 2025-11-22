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
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function LoginCredentials() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setIsLoading(true);
    try {
      // Add your login logic here
        console.log('Login:', email, password);        
      // await signIn(email, password);
      // router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Error', 'Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    // Navigate to forgot password screen
    //router.push('/(auth)/forgot-password');
  };

  const handleSignUp = () => {
    // Navigate to sign up screen
    router.push('/(auth)/register');
  };

  return (
    <LinearGradient colors={['#FFE1B2', '#FFEED7', '#FFF9EF']} style={styles.container}>
      <SafeAreaView style={styles.content}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1, width: '100%' }}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Header with Back Button */}
              <Pressable
                style={({ pressed }) => [
                  styles.backButton,
                  pressed && styles.buttonPressed,
                ]}
                onPress={() => router.back()}
              >
                <Ionicons
                  name="arrow-back"
                  size={IconSizes.lg}
                  color={Colors.light.text}
                />
              </Pressable>
            <View style={styles.header}>
              <Text style={styles.title}>Welcome Back</Text>
              <Image
                source={require('../../assets/images/happy.png')}
                style={styles.image}
              />
              <Text style={styles.subtitle}>We missed You !</Text>
              <Text style={styles.subtitle}>If all you did today was hold yourself together, I am proud of you.</Text>
            </View>

            {/* Form Container */}
            <View style={styles.formContainer}>
              {/* Email Input */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Email</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons
                    name="mail-outline"
                    size={IconSizes.md}
                    color={Colors.light.textSecondary}
                    style={styles.inputIcon}
                  />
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

              {/* Password Input */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Password</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={IconSizes.md}
                    color={Colors.light.textSecondary}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your password"
                    placeholderTextColor={Colors.light.textSecondary}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  <Pressable
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eyeIcon}
                  >
                    <Ionicons
                      name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                      size={IconSizes.md}
                      color={Colors.light.textSecondary}
                    />
                  </Pressable>
                </View>
              </View>

              {/* Forgot Password */}
              <Pressable
                onPress={handleForgotPassword}
                style={({ pressed }) => [
                  styles.forgotPassword,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
              </Pressable>

              {/* Login Button */}
              <Pressable
                style={({ pressed }) => [
                  styles.loginButton,
                  pressed && styles.buttonPressed,
                  isLoading && styles.buttonDisabled,
                ]}
                onPress={handleLogin}
                disabled={isLoading}
              >
                <Text style={styles.loginButtonText}>
                  {isLoading ? 'Logging in...' : 'Login'}
                </Text>
              </Pressable>

              {/* Sign Up Link */}
              <View style={styles.signupContainer}>
                <Text style={styles.signupText}>Don't have an account? </Text>
                <Pressable
                  onPress={handleSignUp}
                  style={({ pressed }) => pressed && styles.buttonPressed}
                >
                  <Text style={styles.signupLink}>Sign Up</Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: Layout.spacing.md,
  },
  header: {
    marginBottom: Layout.spacing.xxl,
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: Layout.borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: FontSizes.display.md,
    color: Colors.light.text,
    fontFamily: FontFamily.nunito.extraBold,
    marginBottom: Layout.spacing.md,
  },
  image: {
    width: Layout.window.width * 0.3,
    aspectRatio: 1,
    marginBottom: Layout.spacing.md,
    transform: [{ scaleX: -1 }],
  },
  subtitle: {
    fontSize: FontSizes.lg,
    color: Colors.light.textSecondary,
    letterSpacing: 0.6,
    lineHeight: FontSizes.lg * 1.6,
    fontFamily: FontFamily.nunito.bold,
    textAlign: 'center',
  },
  formContainer: {
    flex: 1,
    gap: Layout.spacing.lg,
    paddingHorizontal: Layout.spacing.sm,
  },
  inputContainer: {
    gap: Layout.spacing.sm,
  },
  label: {
    fontSize: FontSizes.md,
    color: Colors.light.text,
    fontFamily: FontFamily.nunito.semiBold,
    marginLeft: Layout.spacing.xs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: Layout.borderRadius.lg,
    borderWidth: 2,
    borderColor: Colors.light.border,
    paddingHorizontal: Layout.spacing.md,
  },
  inputIcon: {
    marginRight: Layout.spacing.sm,
  },
  input: {
    flex: 1,
    paddingVertical: Layout.spacing.md,
    fontSize: FontSizes.md,
    fontFamily: FontFamily.nunito.regular,
    color: Colors.light.text,
  },
  eyeIcon: {
    padding: Layout.spacing.xs,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
  },
  forgotPasswordText: {
    fontSize: FontSizes.md,
    color: Colors.light.tint,
    fontFamily: FontFamily.nunito.semiBold,
  },
  loginButton: {
    backgroundColor: Colors.light.text,
    borderRadius: Layout.borderRadius.full,
    paddingVertical: Layout.spacing.md + 2,
    alignItems: 'center',
    marginTop: Layout.spacing.sm,
  },
  loginButtonText: {
    fontSize: FontSizes.lg,
    fontFamily: FontFamily.nunito.bold,
    color: '#FFFFFF',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Layout.spacing.sm,
  },
  signupText: {
    fontSize: FontSizes.md,
    color: Colors.light.textSecondary,
    fontFamily: FontFamily.nunito.regular,
  },
  signupLink: {
    fontSize: FontSizes.md,
    color: Colors.light.tint,
    fontFamily: FontFamily.nunito.bold,
  },
  buttonPressed: {
    opacity: 0.7,
  },
});