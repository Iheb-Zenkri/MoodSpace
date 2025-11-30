// (auth)/register-details.tsx - Step 2: Additional Details

import { Colors, FontFamily, FontSizes, IconSizes, Layout } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState, useRef } from 'react';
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
  Modal,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import {CountryPicker} from "react-native-country-codes-picker";
import { registerUser } from '@/api';

// Custom months and days for picker
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 100 }, (_, i) => currentYear - 13 - i);


export default function RegisterDetails() {
  const router = useRouter();
  const params = useLocalSearchParams<{ name: string; email: string; password: string }>();
  
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // Date picker state
  const [selectedDay, setSelectedDay] = useState(1);
  const [selectedMonth, setSelectedMonth] = useState(0);
  const [selectedYear, setSelectedYear] = useState(YEARS[0]);
  
  // Country picker state
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [countryCode, setCountryCode] = useState({flag:'🇹🇳', code: '+216'});

  // Animation for modals
  const modalAnim = useRef(new Animated.Value(0)).current;

  const showModal = (setter: (v: boolean) => void) => {
    setter(true);
    Animated.spring(modalAnim, { toValue: 1, useNativeDriver: true, tension: 50, friction: 10 }).start();
  };

  const hideModal = (setter: (v: boolean) => void) => {
    Animated.timing(modalAnim, { toValue: 0, useNativeDriver: true, duration: 200 }).start(() => setter(false));
  };
 

const handleSignUp = async () => {
  setIsLoading(true);
  try {
    // Prepare all data
    const fullPhone = phone ? countryCode.code + phone : null;
    const birthdateISO = birthDate ? birthDate.toISOString() : null;
    
    // Create user with ALL details (step 1 + step 2 data)
    const result = await registerUser(
      params.name,           // From step 1
      params.email,          // From step 1
      params.password,       // From step 1
      fullPhone,            // From step 2
      birthdateISO,          // From step 2
      profileImage           // From step 2
    );
    
    console.log('Registration successful:', result);
    
    Alert.alert(
      'Success', 
      'Account created successfully!',
      [
        {
          text: 'OK',
          onPress: () => router.replace('/(auth)/login-credentials')
        }
      ]
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to create account';
    Alert.alert('Error', errorMessage);
  } finally {
    setIsLoading(false);
  }
};
/*
 const handleSignUp = async () => {
  setIsLoading(true);
  try {
    // Create the user with all collected data
    const result = await registerUser(params.name, params.email, params.password);
    
    console.log('Registration successful:', result);
    console.log('Additional details:', {
      phone: countryCode.code + phone,
      birthDate: birthDate?.toISOString(),
      profileImage,
    });
    
    Alert.alert(
      'Success', 
      'Account created successfully!',
      [
        {
          text: 'OK',
          onPress: () => router.replace('/(auth)/login-credentials')
        }
      ]
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to create account';
    Alert.alert('Error', errorMessage);
  } finally {
    setIsLoading(false);
  }
};*/

  const pickImage = async (source: 'camera' | 'gallery') => {
    hideModal(setShowImagePicker);
    
    setTimeout(async () => {
      try {
        if (source === 'camera') {
          const { status } = await ImagePicker.requestCameraPermissionsAsync();
          if (status !== 'granted') {
            Alert.alert('Permission Required', 'Camera permission is needed to take photos.');
            return;
          }
        } else {
          const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
          if (status !== 'granted') {
            Alert.alert('Permission Required', 'Gallery permission is needed to select photos.');
            return;
          }
        }

        const result = source === 'camera'
          ? await ImagePicker.launchCameraAsync({
              mediaTypes: ['images'],
              allowsEditing: true,
              aspect: [1, 1],
              quality: 0.8,
            })
          : await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ['images'],
              allowsEditing: true,
              aspect: [1, 1],
              quality: 0.8,
            });

        if (!result.canceled && result.assets[0]) {
          setProfileImage(result.assets[0].uri);
        }
      } catch (error) {
        console.error('Image picker error:', error);
      }
    }, 300);
  };

  const confirmRemoveImage = () => {
    hideModal(setShowRemoveConfirm);
    setTimeout(() => setProfileImage(null), 200);
  };

  const confirmDateSelection = () => {
    const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
    const day = Math.min(selectedDay, daysInMonth);
    setBirthDate(new Date(selectedYear, selectedMonth, day));
    hideModal(setShowDatePicker);
  };

  const openDatePicker = () => {
    if (birthDate) {
      setSelectedDay(birthDate.getDate());
      setSelectedMonth(birthDate.getMonth());
      setSelectedYear(birthDate.getFullYear());
    }
    showModal(setShowDatePicker);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const calculateAge = (date: Date) => {
    const today = new Date();
    let age = today.getFullYear() - date.getFullYear();
    const monthDiff = today.getMonth() - date.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < date.getDate())) age--;
    return age;
  };

  const getDaysInMonth = () => {
    const days = new Date(selectedYear, selectedMonth + 1, 0).getDate();
    return Array.from({ length: days }, (_, i) => i + 1);
  };

  return (
    <LinearGradient colors={['#FFE1B2', '#FFEED7', '#FFF9EF']} style={styles.container}>
      <SafeAreaView style={styles.content}>
        {/* Top Bar */}
          <View style={styles.stepIndicatorContainer}>
            <View style={[styles.stepConnector, styles.stepConnectorActive]} />
            <View style={styles.stepItem}>
              <View style={[styles.stepCircle, styles.stepCircleActive]}>
                <Ionicons name="checkmark" size={16} color="#FFFFFF" />
              </View>
              <Text style={[styles.stepLabel, styles.stepLabelActive]}>Info</Text>
            </View>
            <View style={[styles.stepConnector, styles.stepConnectorActive]} />
            <View style={styles.stepItem}>
              <View style={[styles.stepCircle, styles.stepCircleActive]}>
                <Text style={[styles.stepNumber, styles.stepNumberActive]}>2</Text>
              </View>
              <Text style={[styles.stepLabel, styles.stepLabelActive]}>Details</Text>
            </View>
            <View style={[styles.stepConnector, styles.stepConnectorActive]} />
          </View>

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1, width: '100%' }}>
          <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            <View style={styles.header}>
              <Text style={styles.title}>Almost There!</Text>
              <Text style={styles.subtitle}>Tell us a bit more about yourself</Text>
            </View>

            <View style={styles.formContainer}>
              {/* Profile Picture */}
                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Profile Picture (Optional)</Text>
                    <Pressable
                    style={({ pressed }) => [styles.imagePickerButton, pressed && styles.buttonPressed, profileImage && styles.imagePickerWithImage]}
                    onPress={() => profileImage ? showModal(setShowRemoveConfirm) : showModal(setShowImagePicker)}
                    >
                    {profileImage ? (
                        <Image source={{ uri: profileImage }} style={styles.profileImage} contentFit="contain" />
                    ) : (
                        <>
                        <View style={styles.cameraIconCircle}>
                            <Ionicons name="camera" size={28} color={Colors.light.tint} />
                        </View>
                        <Text style={styles.imagePickerText}>Tap to add photo</Text>
                        </>
                    )}
                    </Pressable>
                </View>

             {/* Phone Input */}
                <View style={styles.inputContainer}>
                <Text style={styles.label}>Phone Number (Optional)</Text>

                <View style={styles.phoneRow}>
                    {/* Country Code Selector */}
                    <TouchableOpacity
                    onPress={() => setShowCountryPicker(true)}
                    style={styles.countryCodeBox}
                    >
                    <Text style={styles.countryCodeText}>{countryCode.flag} {countryCode.code}</Text>
                    <Ionicons name="chevron-down" size={18} color={Colors.light.text} />
                    </TouchableOpacity>

                    {/* Phone Input */}
                    <View style={styles.phoneInputWrapper}>
                    <Ionicons
                        name="call-outline"
                        size={IconSizes.md}
                        color={Colors.light.textSecondary}
                        style={styles.inputIcon}
                    />
                    <TextInput
                        style={styles.phoneInput}
                        placeholder="Enter your phone number"
                        placeholderTextColor={Colors.light.textSecondary}
                        value={phone}
                        onChangeText={setPhone}
                        keyboardType="phone-pad"
                    />
                    </View>
                </View>

                {/* Country Picker Modal */}
                <CountryPicker
                    show={showCountryPicker}
                    pickerButtonOnPress={(item) => {
                    setCountryCode({flag: item.flag, code: item.dial_code});
                    console.log(item.flag);
                    setShowCountryPicker(false);
                    }}
                    lang="en"
                    style={{
                    modal: {
                        backgroundColor: "#FFF",
                        borderRadius: "24 24 0 0",
                        paddingVertical: 10,
                        paddingHorizontal: 10,
                        height: Layout.window.height * 0.6,
                    },
                    countryName: {
                        fontSize: 16,
                    },
                    dialCode: {
                        fontSize: 16,
                        fontWeight: "600",
                    },
                    }}
                />
                </View>


              {/* Date of Birth */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Date of Birth (Optional)</Text>
                <Pressable style={({ pressed }) => [styles.inputWrapper, pressed && styles.buttonPressed]} onPress={openDatePicker}>
                  <Ionicons name="calendar-outline" size={IconSizes.md} color={Colors.light.textSecondary} style={styles.inputIcon} />
                  <Text style={[styles.dateText, !birthDate && styles.placeholderText]}>
                    {birthDate ? formatDate(birthDate) : 'Select your birth date'}
                  </Text>
                  {birthDate && (
                    <View style={styles.ageBadge}>
                      <Text style={styles.ageBadgeText}>{calculateAge(birthDate)} yrs</Text>
                    </View>
                  )}
                  <Ionicons name="chevron-down" size={IconSizes.md} color={Colors.light.textSecondary} />
                </Pressable>
              </View>

              <Pressable
                style={({ pressed }) => [styles.signUpButton, pressed && styles.buttonPressed, isLoading && styles.buttonDisabled]}
                onPress={handleSignUp}
                disabled={isLoading}
              >
                <Text style={styles.signUpButtonText}>{isLoading ? 'Creating Account...' : 'Create Account'}</Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Image Picker Modal */}
        <Modal transparent visible={showImagePicker} animationType="fade" onRequestClose={() => hideModal(setShowImagePicker)}>
          <Pressable style={styles.modalOverlay} onPress={() => hideModal(setShowImagePicker)}>
            <Animated.View style={[styles.modalContent, { transform: [{ scale: modalAnim.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] }) }], opacity: modalAnim }]}>
              <LinearGradient colors={['#FFF9EF', '#FFEED7']} style={styles.modalGradient}>
                <View style={styles.modalHeader}>
                  <View style={styles.modalIconCircle}>
                    <Ionicons name="image" size={32} color={Colors.light.tint} />
                  </View>
                  <Text style={styles.modalTitle}>Add Profile Photo</Text>
                  <Text style={styles.modalSubtitle}>Choose how you'd like to add your photo</Text>
                </View>

                <View style={styles.modalOptions}>
                  <Pressable style={({ pressed }) => [styles.modalOption, pressed && styles.modalOptionPressed]} onPress={() => pickImage('camera')}>
                    <View style={styles.modalOptionIcon}>
                      <Ionicons name="camera" size={24} color={Colors.light.tint} />
                    </View>
                    <View style={styles.modalOptionText}>
                      <Text style={styles.modalOptionTitle}>Take Photo</Text>
                      <Text style={styles.modalOptionDesc}>Use your camera</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={Colors.light.textSecondary} />
                  </Pressable>

                  <Pressable style={({ pressed }) => [styles.modalOption, pressed && styles.modalOptionPressed]} onPress={() => pickImage('gallery')}>
                    <View style={styles.modalOptionIcon}>
                      <Ionicons name="images" size={24} color={Colors.light.tint} />
                    </View>
                    <View style={styles.modalOptionText}>
                      <Text style={styles.modalOptionTitle}>Choose from Gallery</Text>
                      <Text style={styles.modalOptionDesc}>Select existing photo</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={Colors.light.textSecondary} />
                  </Pressable>
                </View>

                <Pressable style={({ pressed }) => [styles.modalCancelButton, pressed && styles.buttonPressed]} onPress={() => hideModal(setShowImagePicker)}>
                  <Text style={styles.modalCancelText}>Cancel</Text>
                </Pressable>
              </LinearGradient>
            </Animated.View>
          </Pressable>
        </Modal>

        {/* Remove Image Confirmation Modal */}
        <Modal transparent visible={showRemoveConfirm} animationType="fade" onRequestClose={() => hideModal(setShowRemoveConfirm)}>
          <Pressable style={styles.modalOverlay} onPress={() => hideModal(setShowRemoveConfirm)}>
            <Animated.View style={[styles.modalContent, { transform: [{ scale: modalAnim.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] }) }], opacity: modalAnim }]}>
              <LinearGradient colors={['#FFF9EF', '#FFEED7']} style={styles.modalGradient}>
                <View style={styles.modalHeader}>
                  <View style={[styles.modalIconCircle, styles.modalIconCircleWarning]}>
                    <Ionicons name="trash" size={32} color="#E57373" />
                  </View>
                  <Text style={styles.modalTitle}>Remove Photo?</Text>
                  <Text style={styles.modalSubtitle}>Your profile picture will be removed</Text>
                </View>

                <View style={styles.modalButtons}>
                  <Pressable style={({ pressed }) => [styles.modalButtonSecondary, pressed && styles.buttonPressed]} onPress={() => hideModal(setShowRemoveConfirm)}>
                    <Text style={styles.modalButtonSecondaryText}>Keep Photo</Text>
                  </Pressable>
                  <Pressable style={({ pressed }) => [styles.modalButtonDanger, pressed && styles.buttonPressed]} onPress={confirmRemoveImage}>
                    <Ionicons name="trash-outline" size={18} color="#FFFFFF" />
                    <Text style={styles.modalButtonDangerText}>Remove</Text>
                  </Pressable>
                </View>
              </LinearGradient>
            </Animated.View>
          </Pressable>
        </Modal>

        {/* Custom Date Picker Modal */}
        <Modal transparent visible={showDatePicker} animationType="fade" onRequestClose={() => hideModal(setShowDatePicker)}>
          <Pressable style={styles.modalOverlay} onPress={() => hideModal(setShowDatePicker)}>
            <Animated.View style={[styles.datePickerContent, { transform: [{ scale: modalAnim.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] }) }], opacity: modalAnim }]}>
              <LinearGradient colors={['#FFF9EF', '#FFEED7', '#FFE1B2']} style={styles.datePickerGradient}>
                <View style={styles.datePickerHeader}>
                  <Text style={styles.datePickerTitle}>Select Birth Date</Text>
                  <Text style={styles.datePickerPreview}>
                    {MONTHS[selectedMonth]} {selectedDay}, {selectedYear}
                  </Text>
                </View>

                <View style={styles.pickerContainer}>
                  {/* Month Picker */}
                  <View style={styles.pickerColumn}>
                    <Text style={styles.pickerLabel}>Month</Text>
                    <ScrollView style={styles.pickerScroll} showsVerticalScrollIndicator={false}>
                      {MONTHS.map((month, index) => (
                        <Pressable key={month} style={[styles.pickerItem, selectedMonth === index && styles.pickerItemSelected]} onPress={() => setSelectedMonth(index)}>
                          <Text style={[styles.pickerItemText, selectedMonth === index && styles.pickerItemTextSelected]}>{month}</Text>
                        </Pressable>
                      ))}
                    </ScrollView>
                  </View>

                  {/* Day Picker */}
                  <View style={styles.pickerColumnSmall}>
                    <Text style={styles.pickerLabel}>Day</Text>
                    <ScrollView style={styles.pickerScroll} showsVerticalScrollIndicator={false}>
                      {getDaysInMonth().map((day) => (
                        <Pressable key={day} style={[styles.pickerItem, selectedDay === day && styles.pickerItemSelected]} onPress={() => setSelectedDay(day)}>
                          <Text style={[styles.pickerItemText, selectedDay === day && styles.pickerItemTextSelected]}>{day}</Text>
                        </Pressable>
                      ))}
                    </ScrollView>
                  </View>

                  {/* Year Picker */}
                  <View style={styles.pickerColumnSmall}>
                    <Text style={styles.pickerLabel}>Year</Text>
                    <ScrollView style={styles.pickerScroll} showsVerticalScrollIndicator={false}>
                      {YEARS.map((year) => (
                        <Pressable key={year} style={[styles.pickerItem, selectedYear === year && styles.pickerItemSelected]} onPress={() => setSelectedYear(year)}>
                          <Text style={[styles.pickerItemText, selectedYear === year && styles.pickerItemTextSelected]}>{year}</Text>
                        </Pressable>
                      ))}
                    </ScrollView>
                  </View>
                </View>

                <View style={styles.datePickerButtons}>
                  <Pressable style={({ pressed }) => [styles.datePickerCancelBtn, pressed && styles.buttonPressed]} onPress={() => hideModal(setShowDatePicker)}>
                    <Text style={styles.datePickerCancelText}>Cancel</Text>
                  </Pressable>
                  <Pressable style={({ pressed }) => [styles.datePickerConfirmBtn, pressed && styles.buttonPressed]} onPress={confirmDateSelection}>
                    <Ionicons name="checkmark" size={20} color="#FFFFFF" />
                    <Text style={styles.datePickerConfirmText}>Confirm</Text>
                  </Pressable>
                </View>
              </LinearGradient>
            </Animated.View>
          </Pressable>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1 },
  stepIndicatorContainer: { flexDirection: 'row', justifyContent: 'center',paddingHorizontal: Layout.spacing.md,paddingBottom: Layout.spacing.md,marginTop:Layout.spacing.lg},
  stepItem: { alignItems: 'center', gap: Layout.spacing.xs },
  stepCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'transparent', borderWidth: 2, borderColor: Colors.light.tint, alignItems: 'center', justifyContent: 'center', opacity: 0.3 },
  stepCircleActive: { backgroundColor: Colors.light.tint, opacity: 1 },
  stepNumber: { fontSize: FontSizes.md, fontFamily: FontFamily.nunito.bold, color: Colors.light.text, opacity: 0.9 },
  stepNumberActive: { color: '#FFFFFF', opacity: 1 },
  stepLabel: { fontSize: FontSizes.xs, fontFamily: FontFamily.nunito.semiBold, color: Colors.light.textSecondary },
  stepLabelActive: { color: Colors.light.tint },
  stepConnector: { width: Layout.window.width * 0.20, height: 2, backgroundColor: Colors.light.tint, marginHorizontal: Layout.spacing.xs, marginTop: Layout.spacing.md, opacity: 0.3 },
  stepConnectorActive: { opacity: 1 },
  scrollContent: { flexGrow: 1, padding: Layout.spacing.md, paddingTop: Layout.spacing.sm, paddingBottom: Layout.spacing.xxl },
  header: { alignItems: 'center', marginBottom: Layout.spacing.xl },
  title: { fontSize: FontSizes.display.md, color: Colors.light.text, fontFamily: FontFamily.nunito.extraBold, marginBottom: Layout.spacing.sm },
  subtitle: { fontSize: FontSizes.lg, color: Colors.light.textSecondary, fontFamily: FontFamily.nunito.semiBold, textAlign: 'center', paddingHorizontal: Layout.spacing.md },
  formContainer: { gap: Layout.spacing.lg, paddingHorizontal: Layout.spacing.sm },
  inputContainer: { gap: Layout.spacing.sm },
  label: { fontSize: FontSizes.md, color: Colors.light.text, fontFamily: FontFamily.nunito.semiBold, marginLeft: Layout.spacing.xs },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: Layout.borderRadius.lg, borderWidth: 2, borderColor: Colors.light.border, paddingHorizontal: Layout.spacing.md, minHeight: 56 },
  inputIcon: { marginRight: Layout.spacing.sm },
  input: { flex: 1, paddingVertical: Layout.spacing.md, fontSize: FontSizes.md, fontFamily: FontFamily.nunito.regular, color: Colors.light.text },
  dateText: { flex: 1, paddingVertical: Layout.spacing.md, fontSize: FontSizes.md, fontFamily: FontFamily.nunito.regular, color: Colors.light.text },
  placeholderText: { color: Colors.light.textSecondary },
  ageBadge: { backgroundColor: Colors.light.tint, paddingHorizontal: Layout.spacing.sm, paddingVertical: Layout.spacing.xs, borderRadius: Layout.borderRadius.full, marginRight: Layout.spacing.sm },
  ageBadgeText: { fontSize: FontSizes.sm, fontFamily: FontFamily.nunito.bold, color: '#FFFFFF' },
  imagePickerButton: { height: 160, backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: Layout.borderRadius.xl, borderWidth: 2, borderColor: Colors.light.border, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center', gap: Layout.spacing.sm, overflow: 'hidden' },
  imagePickerWithImage: { borderStyle: 'solid', borderColor: Colors.light.tint },
  cameraIconCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(255, 255, 255, 0.9)', alignItems: 'center', justifyContent: 'center', marginBottom: Layout.spacing.xs },
  profileImage: { width: '100%', height: '100%' },
  phoneRow: {
  flexDirection: "row",
  alignItems: "center",
  gap: 8,
},

countryCodeBox: {flexDirection: "row",alignItems: "center",
  justifyContent: "center",
  paddingHorizontal: 12,
  borderWidth: 2,
  borderColor: Colors.light.border,
  backgroundColor: "rgba(255,255,255,0.7)",
  height: 56,
  borderRadius: Layout.borderRadius.lg,
  gap: 4,
},

countryCodeText: {
  fontSize: FontSizes.md,
  fontFamily: FontFamily.nunito.bold,
  color: Colors.light.text,
},

phoneInputWrapper: {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "rgba(255,255,255,0.7)",
  borderRadius: Layout.borderRadius.lg,
  borderWidth: 2,
  borderColor: Colors.light.border,
  paddingHorizontal: Layout.spacing.md,
  height: 56,
},

phoneInput: {
  flex: 1,
  fontSize: FontSizes.md,
  fontFamily: FontFamily.nunito.regular,
  color: Colors.light.text,
  paddingVertical: 10,
},

  imagePickerText: { fontSize: FontSizes.md, color: Colors.light.textSecondary, fontFamily: FontFamily.nunito.semiBold },
  signUpButton: { backgroundColor: Colors.light.text, borderRadius: Layout.borderRadius.full, paddingVertical: Layout.spacing.md + 2, alignItems: 'center', marginTop: Layout.spacing.md },
  signUpButtonText: { fontSize: FontSizes.lg, fontFamily: FontFamily.nunito.bold, color: '#FFFFFF' },
  skipButton: { paddingVertical: Layout.spacing.sm, alignItems: 'center' },
  skipButtonText: { fontSize: FontSizes.md, color: Colors.light.textSecondary, fontFamily: FontFamily.nunito.semiBold },
  buttonDisabled: { opacity: 0.6 },
  loginContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: Layout.spacing.xl },
  loginText: { fontSize: FontSizes.md, color: Colors.light.textSecondary, fontFamily: FontFamily.nunito.regular },
  loginLink: { fontSize: FontSizes.md, color: Colors.light.tint, fontFamily: FontFamily.nunito.bold },
  buttonPressed: { opacity: 0.7 },
  // Modal Styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.5)', justifyContent: 'center', alignItems: 'center', padding: Layout.spacing.lg },
  modalContent: { width: '100%', maxWidth: 340, borderRadius: Layout.borderRadius.xl, overflow: 'hidden' },
  modalGradient: { padding: Layout.spacing.lg },
  modalHeader: { alignItems: 'center', marginBottom: Layout.spacing.lg },
  modalIconCircle: { width: 70, height: 70, borderRadius: 35, backgroundColor: 'rgba(255, 255, 255, 0.8)', alignItems: 'center', justifyContent: 'center', marginBottom: Layout.spacing.md },
  modalIconCircleWarning: { backgroundColor: 'rgba(229, 115, 115, 0.15)' },
  modalTitle: { fontSize: FontSizes.xl, fontFamily: FontFamily.nunito.bold, color: Colors.light.text, marginBottom: Layout.spacing.xs },
  modalSubtitle: { fontSize: FontSizes.md, fontFamily: FontFamily.nunito.regular, color: Colors.light.textSecondary, textAlign: 'center' },
  modalOptions: { gap: Layout.spacing.sm, marginBottom: Layout.spacing.lg },
  modalOption: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: Layout.borderRadius.lg, padding: Layout.spacing.md },
  modalOptionPressed: { backgroundColor: 'rgba(255, 255, 255, 0.9)' },
  modalOptionIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255, 255, 255, 0.8)', alignItems: 'center', justifyContent: 'center', marginRight: Layout.spacing.md },
  modalOptionText: { flex: 1 },
  modalOptionTitle: { fontSize: FontSizes.md, fontFamily: FontFamily.nunito.semiBold, color: Colors.light.text },
  modalOptionDesc: { fontSize: FontSizes.sm, fontFamily: FontFamily.nunito.regular, color: Colors.light.textSecondary },
  modalCancelButton: { backgroundColor: 'rgba(255, 255, 255, 0.5)', borderRadius: Layout.borderRadius.full, paddingVertical: Layout.spacing.md, alignItems: 'center' },
  modalCancelText: { fontSize: FontSizes.md, fontFamily: FontFamily.nunito.semiBold, color: Colors.light.textSecondary },
  modalButtons: { flexDirection: 'row', gap: Layout.spacing.sm },
  modalButtonSecondary: { flex: 1, backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: Layout.borderRadius.full, paddingVertical: Layout.spacing.md, alignItems: 'center' },
  modalButtonSecondaryText: { fontSize: FontSizes.md, fontFamily: FontFamily.nunito.semiBold, color: Colors.light.text },
  modalButtonDanger: { flex: 1, backgroundColor: '#E57373', borderRadius: Layout.borderRadius.full, paddingVertical: Layout.spacing.md, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: Layout.spacing.xs },
  modalButtonDangerText: { fontSize: FontSizes.md, fontFamily: FontFamily.nunito.bold, color: '#FFFFFF' },
  // Date Picker Styles
  datePickerContent: { width: '100%', maxWidth: 360, borderRadius: Layout.borderRadius.xl, overflow: 'hidden' },
  datePickerGradient: { padding: Layout.spacing.lg },
  datePickerHeader: { alignItems: 'center', marginBottom: Layout.spacing.lg },
  datePickerTitle: { fontSize: FontSizes.xl, fontFamily: FontFamily.nunito.bold, color: Colors.light.text },
  datePickerPreview: { fontSize: FontSizes.md, fontFamily: FontFamily.nunito.semiBold, color: Colors.light.tint, marginTop: Layout.spacing.xs },
  pickerContainer: { flexDirection: 'row', gap: Layout.spacing.sm, marginBottom: Layout.spacing.lg },
  pickerColumn: { flex: 2 },
  pickerColumnSmall: { flex: 1 },
  pickerLabel: { fontSize: FontSizes.sm, fontFamily: FontFamily.nunito.bold, color: Colors.light.textSecondary, textAlign: 'center', marginBottom: Layout.spacing.sm },
  pickerScroll: { height: 180, backgroundColor: 'rgba(255, 255, 255, 0.5)', borderRadius: Layout.borderRadius.lg },
  pickerItem: { paddingVertical: Layout.spacing.sm, paddingHorizontal: Layout.spacing.sm, alignItems: 'center' },
  pickerItemSelected: { backgroundColor: Colors.light.tint, borderRadius: Layout.borderRadius.md, marginHorizontal: Layout.spacing.xs },
  pickerItemText: { fontSize: FontSizes.md, fontFamily: FontFamily.nunito.regular, color: Colors.light.text },
  pickerItemTextSelected: { fontFamily: FontFamily.nunito.bold, color: '#FFFFFF' },
  datePickerButtons: { flexDirection: 'row', gap: Layout.spacing.sm },
  datePickerCancelBtn: { flex: 1, backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: Layout.borderRadius.full, paddingVertical: Layout.spacing.md, alignItems: 'center' },
  datePickerCancelText: { fontSize: FontSizes.md, fontFamily: FontFamily.nunito.semiBold, color: Colors.light.textSecondary },
  datePickerConfirmBtn: { flex: 1, backgroundColor: Colors.light.tint, borderRadius: Layout.borderRadius.full, paddingVertical: Layout.spacing.md, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: Layout.spacing.xs },
  datePickerConfirmText: { fontSize: FontSizes.md, fontFamily: FontFamily.nunito.bold, color: '#FFFFFF' },
});