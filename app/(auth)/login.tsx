import { Colors, FontFamily, FontSizes, IconSizes, Layout } from '@/constants/theme';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function Login() {
  const router = useRouter();

  const handleGoogleLogin = () => {
    console.log('Login with Google');
    // Add Google OAuth logic here
  };

  const handleFacebookLogin = () => {
    console.log('Login with Facebook');
    // Add Facebook OAuth logic here
  };

  const handleiCloudLogin = () => {
    console.log('Login with iCloud');
    // Add iCloud OAuth logic here
  };

  const handleCredentialsLogin = () => {
    router.push('/(auth)/login-credentials');
  };

  return (
    <LinearGradient colors={['#FFE1B2', '#FFEED7','#FFF9EF']} style={styles.container}>
      <SafeAreaView style={styles.content}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
          style={{ flex: 1, width: '100%' }}
        >
          <View style={styles.innerContent}>
            <View style={styles.header}> 
              <Text style={styles.title}>Login to MoodSpace</Text>
              <Image
                source={require('../../assets/images/happy.png')}
                style={styles.image}
              />
              <Text style={styles.subtitle}>
                Complete your profile to save your preferences and access your Mood history.
              </Text>
            </View>

            <View style={styles.buttonContainer}>
              {/* Google Login Button */}
              <Pressable 
                style={({ pressed }) => [
                  styles.oauthButton,
                  pressed && styles.buttonPressed
                ]}
                onPress={handleGoogleLogin}
              >
                <View style={styles.iconContainer}>
                  <Ionicons name="logo-google" size={IconSizes.md} color={Colors.light.text} />
                </View>
                <Text style={styles.oauthButtonText}>Continue with Google</Text>
              </Pressable>

              {/* Facebook Login Button */}
              <Pressable 
                style={({ pressed }) => [
                  styles.oauthButton,
                  pressed && styles.buttonPressed
                ]}
                onPress={handleFacebookLogin}
              >
                <View style={styles.iconContainer}>
                  <Ionicons name="logo-facebook" size={IconSizes.md} color={Colors.light.text}/>
                </View>
                <Text style={styles.oauthButtonText}>Continue with Facebook</Text>
              </Pressable>

              {/* Apple Login Button */}
              <Pressable 
                style={({ pressed }) => [
                  styles.oauthButton,
                  pressed && styles.buttonPressed
                ]}
                onPress={handleiCloudLogin}
              >
               <View style={styles.iconContainer}>
                  <Ionicons name="logo-apple" size={IconSizes.md} color={Colors.light.text}/>
                </View>
                <Text style={styles.oauthButtonText}>Continue with iCloud</Text>
              </Pressable>

              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or</Text>
                <View style={styles.dividerLine} />
              </View>

              <Pressable 
                style={({ pressed }) => [
                  styles.credentialsButton,
                  pressed && styles.buttonPressed
                ]}
                onPress={handleCredentialsLogin}
              >
                <Text style={styles.credentialsButtonText}>Login with Email & Password</Text>
              </Pressable>
            </View>
          </View>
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
    padding: Layout.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerContent: {
    flex: 1,
    width: '100%',
    justifyContent: 'space-between',
    paddingVertical: Layout.spacing.xl,
  },
  header: {
    alignItems: 'center',
    gap: Layout.spacing.md,
  },
  image: {
    width: Layout.window.width * 0.4,
    aspectRatio: 1,
    marginBottom: Layout.spacing.sm,
  },
  title: {
    fontSize: FontSizes.display.sm,
    color: Colors.light.text,
    fontFamily: FontFamily.nunito.extraBold,
    marginBottom: Layout.spacing.sm,
  },
  subtitle: {
    fontSize: FontSizes.lg,
    color: Colors.light.textSecondary,
    fontFamily: FontFamily.nunito.semiBold,
    textAlign: 'center',
    paddingHorizontal: Layout.spacing.md,
  },
  buttonContainer: {
    width: '100%',
    gap: Layout.spacing.md,
    paddingHorizontal: Layout.spacing.md,
  },
  oauthButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderRadius: Layout.borderRadius.full,
    paddingVertical: Layout.borderRadius.lg,
    paddingHorizontal: Layout.spacing.xl,
    borderWidth: 2,
    borderColor: Colors.light.border
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Layout.spacing.md,
  },
  oauthButtonText: {
    flex: 1,
    fontSize: FontSizes.md,
    fontFamily: FontFamily.nunito.bold,
    color: Colors.light.text,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Layout.spacing.sm,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.light.border,
  },
  dividerText: {
    marginHorizontal: Layout.spacing.md,
    fontSize: FontSizes.lg,
    fontFamily: FontFamily.nunito.medium,
    color: Colors.light.textSecondary,
  },
  credentialsButton: {
    backgroundColor: Colors.light.text,
    borderRadius: Layout.borderRadius.full,
    paddingVertical: Layout.spacing.md + 2,
    paddingHorizontal: Layout.spacing.lg,
    alignItems: 'center',
  },
  credentialsButtonText: {
    fontSize: FontSizes.md,
    fontFamily: FontFamily.nunito.bold,
    color: '#FFFFFF',
  },
  buttonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
});