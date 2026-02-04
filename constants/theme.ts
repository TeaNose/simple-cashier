import { Platform } from 'react-native';

/**
 * Modern color palette for Simple Cashier app.
 * Uses a warm indigo/violet primary with emerald accents.
 */

export const Palette = {
  // Primary - Indigo
  primary50: '#EEF2FF',
  primary100: '#E0E7FF',
  primary200: '#C7D2FE',
  primary400: '#818CF8',
  primary500: '#6366F1',
  primary600: '#4F46E5',
  primary700: '#4338CA',

  // Accent - Emerald
  accent50: '#ECFDF5',
  accent100: '#D1FAE5',
  accent400: '#34D399',
  accent500: '#10B981',
  accent600: '#059669',

  // Warm Neutrals
  gray50: '#FAFAF9',
  gray100: '#F5F5F4',
  gray200: '#E7E5E4',
  gray300: '#D6D3D1',
  gray400: '#A8A29E',
  gray500: '#78716C',
  gray600: '#57534E',
  gray700: '#44403C',
  gray800: '#292524',
  gray900: '#1C1917',

  // Semantic
  error: '#EF4444',
  warning: '#F59E0B',
  success: '#10B981',
  info: '#3B82F6',

  white: '#FFFFFF',
  black: '#000000',
};

export const Colors = {
  light: {
    text: Palette.gray900,
    textSecondary: Palette.gray500,
    textTertiary: Palette.gray400,
    background: Palette.gray50,
    surface: Palette.white,
    surfaceElevated: Palette.white,
    primary: Palette.primary500,
    primaryLight: Palette.primary50,
    accent: Palette.accent500,
    accentLight: Palette.accent50,
    border: Palette.gray200,
    borderLight: Palette.gray100,
    icon: Palette.gray400,
    tint: Palette.primary500,
    tabIconDefault: Palette.gray400,
    tabIconSelected: Palette.primary500,
    tabBarBackground: Palette.white,
    placeholder: Palette.gray400,
    inputBackground: Palette.white,
    cardShadow: 'rgba(0, 0, 0, 0.06)',
  },
  dark: {
    text: '#F5F5F4',
    textSecondary: '#A8A29E',
    textTertiary: '#78716C',
    background: '#0C0A09',
    surface: '#1C1917',
    surfaceElevated: '#292524',
    primary: '#818CF8',
    primaryLight: 'rgba(99, 102, 241, 0.15)',
    accent: '#34D399',
    accentLight: 'rgba(16, 185, 129, 0.15)',
    border: '#44403C',
    borderLight: '#292524',
    icon: '#78716C',
    tint: '#818CF8',
    tabIconDefault: '#78716C',
    tabIconSelected: '#818CF8',
    tabBarBackground: '#1C1917',
    placeholder: '#78716C',
    inputBackground: '#292524',
    cardShadow: 'rgba(0, 0, 0, 0.3)',
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};

export const Shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
};

export const Fonts = Platform.select({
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
});
