/**
 * App Constants - Centralized design system
 * Colors, themes, icons, images, fonts, and dimensions
 */

import { Platform, Dimensions } from 'react-native';

// ============================================================================
// DIMENSIONS
// ============================================================================
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const Layout = {
  window: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  isSmallDevice: SCREEN_WIDTH < 375,
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
    xxxl: 48,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
    full: 9999,
  },
};

// ============================================================================
// COLORS
// ============================================================================
const tintColorLight = '#432A25';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#1D100D',
    textSecondary: '#7E544B',
    background: '#fff',
    backgroundSecondary: '#f5f5f5',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    border: '#432A25',
    card: '#fff',
    error: '#ff3b30',
    success: '#34c759',
    warning: '#ff9500',
    info: '#007aff',
  },
  dark: {
    text: '#ECEDEE',
    textSecondary: '#9BA1A6',
    background: '#151718',
    backgroundSecondary: '#1c1e1f',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    border: '#2c2c2e',
    card: '#1c1e1f',
    error: '#ff453a',
    success: '#32d74b',
    warning: '#ff9f0a',
    info: '#0a84ff',
  },
};

// ============================================================================
// FONTS
// ============================================================================
export const FontFamily = {
  // Nunito font family
  nunito: {
    light: 'Nunito_300Light',
    regular: 'Nunito_400Regular',
    medium: 'Nunito_500Medium',
    semiBold: 'Nunito_600SemiBold',
    bold: 'Nunito_700Bold',
    extraBold: 'Nunito_800ExtraBold',
    black: 'Nunito_900Black',
    // Italic variants
    lightItalic: 'Nunito_300Light_Italic',
    regularItalic: 'Nunito_400Regular_Italic',
    mediumItalic: 'Nunito_500Medium_Italic',
    semiBoldItalic: 'Nunito_600SemiBold_Italic',
    boldItalic: 'Nunito_700Bold_Italic',
    extraBoldItalic: 'Nunito_800ExtraBold_Italic',
    blackItalic: 'Nunito_900Black_Italic',
  },
  // System fallbacks
  system: Platform.select({
    ios: {
      sans: 'system-ui',
      serif: 'ui-serif',
      rounded: 'ui-rounded',
      mono: 'ui-monospace',
    },
    default: {
      sans: 'normal',
      serif: 'serif',
      rounded: 'normal',
      mono: 'monospace',
    },
    web: {
      sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      serif: "Georgia, 'Times New Roman', serif",
      rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
      mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
    },
  }),
};

// Default font configuration
export const Fonts = {
  light: FontFamily.nunito.light,
  regular: FontFamily.nunito.regular,
  medium: FontFamily.nunito.medium,
  semiBold: FontFamily.nunito.semiBold,
  bold: FontFamily.nunito.bold,
  extraBold: FontFamily.nunito.extraBold,
  black: FontFamily.nunito.black,
};

export const FontSizes = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 20,
  xxxl: 24,
  display: {
    sm: 28,
    md: 32,
    lg: 40,
    xl: 48,
  },
};

export const FontWeights = {
  light: '300' as const,
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
  black: '900' as const,
};

// ============================================================================
// ICONS
// ============================================================================
export const IconSizes = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
  xxl: 32,
  xxxl: 40,
};

export const IconNames = {
  home: 'home',
  search: 'search',
  profile: 'person',
  settings: 'settings',
  back: 'arrow-back',
  forward: 'arrow-forward',
  close: 'close',
  menu: 'menu',
  add: 'add',
  remove: 'remove',
  edit: 'edit',
  delete: 'trash',
  save: 'save',
  share: 'share',
  favorite: 'heart',
  notification: 'notifications',
  camera: 'camera',
  image: 'image',
  // Add your app-specific icon names here
} as const;

// ============================================================================
// IMAGES
// ============================================================================
export const Images = {
  
 // Add your image paths here
  // Example:
  // splash: require('@/assets/images/splash.png'),
  // onboarding1: require('@/assets/images/onboarding-1.png'),
};

// ============================================================================
// THEMES
// ============================================================================
export const Theme = {
  light: {
    colors: Colors.light,
    fonts: Fonts,
    fontSizes: FontSizes,
    fontWeights: FontWeights,
    spacing: Layout.spacing,
    borderRadius: Layout.borderRadius,
    iconSizes: IconSizes,
  },
  dark: {
    colors: Colors.dark,
    fonts: Fonts,
    fontSizes: FontSizes,
    fontWeights: FontWeights,
    spacing: Layout.spacing,
    borderRadius: Layout.borderRadius,
    iconSizes: IconSizes,
  },
};

// ============================================================================
// SHADOWS (Platform-specific)
// ============================================================================
export const Shadows = {
  small: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
    android: {
      elevation: 2,
    },
    default: {},
  }),
  medium: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
    },
    android: {
      elevation: 4,
    },
    default: {},
  }),
  large: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
    },
    android: {
      elevation: 8,
    },
    default: {},
  }),
};

// ============================================================================
// ANIMATIONS
// ============================================================================
export const Animations = {
  duration: {
    fast: 150,
    normal: 250,
    slow: 350,
  },
  easing: {
    linear: 'linear' as const,
    ease: 'ease' as const,
    easeIn: 'ease-in' as const,
    easeOut: 'ease-out' as const,
    easeInOut: 'ease-in-out' as const,
  },
};

// ============================================================================
// Z-INDEX
// ============================================================================
export const ZIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
};

// ============================================================================
// TYPE EXPORTS
// ============================================================================
export type ColorScheme = 'light' | 'dark';
export type ThemeColors = typeof Colors.light;
export type SpacingKey = keyof typeof Layout.spacing;
export type BorderRadiusKey = keyof typeof Layout.borderRadius;
export type FontSizeKey = keyof typeof FontSizes;
export type IconSizeKey = keyof typeof IconSizes;