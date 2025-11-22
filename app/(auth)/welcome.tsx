import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Fonts, FontSizes, Layout } from '@/constants/theme';

export default function Welcome() {
  const router = useRouter();

  return (
    <LinearGradient colors={['#EFA09F', '#F4CBC0','#FEFCFC']} style={styles.container}>
      <SafeAreaView style={styles.content}>
        <View style={styles.header}>
          <Image
            source={require('../../assets/images/happier.png')}
            style={styles.image}
          />
          <Text style={styles.title}>Hello, Mood Explorer!</Text>
        <Text style={styles.subtitle}>Catch your moods, uncover your patterns, own your day</Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push('/(auth)/register')}
          >
            <Text style={styles.primaryButtonText}>Get Started</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => router.push('/(auth)/login')}
          >
            <Text style={styles.secondaryButtonText}>I already have an account</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: Layout.window.width * 0.6,
    aspectRatio: 1,
    marginBottom: 24,
    resizeMode: 'contain',
  },
  content: {
    flex: 1,
    paddingHorizontal: Layout.spacing.md,
    paddingBottom: Layout.spacing.xxl,
  },
  header: {
    flex: 1,
    justifyContent: 'center',
    gap: Layout.spacing.md,
    alignItems: 'center',
  },
  title: {
    fontSize: FontSizes.display.md,
    fontFamily: Fonts.extraBold,
    color: Colors.light.text,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FontSizes.xl,
    fontFamily: Fonts.regular,
    color: Colors.light.textSecondary,
    opacity: 0.6,
    textAlign: 'center',
    paddingHorizontal: Layout.spacing.md,
  },
  buttonContainer: {
    gap: Layout.spacing.xl,
    paddingHorizontal: Layout.spacing.sm,
  },
  primaryButton: {
    backgroundColor: Colors.light.text,
    paddingVertical: Layout.spacing.md,
    borderRadius: Layout.borderRadius.full,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: FontSizes.xl,
    fontFamily: Fonts.semiBold,
    letterSpacing: 1,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingVertical: Layout.spacing.md - 2,
    borderRadius: Layout.borderRadius.full,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.light.border,
  },
  secondaryButtonText: {
    color: Colors.light.text,
    fontSize: FontSizes.xl,
    fontFamily: Fonts.semiBold,
    letterSpacing: 1,
  },
});