/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

/** PULSE: run brand — teal = primary, red = danger */
export const PULSE = {
  teal: '#14b8a6',
  tealDim: '#0d9488',
  red: '#ef4444',
  redDim: '#dc2626',
  background: '#0a0a0a',
  card: '#141414',
  cardBorder: '#1f1f1f',
  text: '#fafafa',
  textMuted: '#a3a3a3',
  safety: '#14b8a6',
  alert: '#f59e0b',
  danger: '#ef4444',
} as const;

const tintColorLight = PULSE.teal;
const tintColorDark = PULSE.teal;

export const Colors = {
  light: {
    text: '#0a0a0a',
    background: '#fafafa',
    tint: tintColorLight,
    icon: '#737373',
    tabIconDefault: '#737373',
    tabIconSelected: tintColorLight,
    card: '#fff',
    teal: PULSE.teal,
    red: PULSE.red,
    cardBorder: PULSE.cardBorder,
    textMuted: PULSE.textMuted,
  },
  dark: {
    text: PULSE.text,
    background: PULSE.background,
    tint: tintColorDark,
    icon: PULSE.textMuted,
    tabIconDefault: PULSE.textMuted,
    tabIconSelected: tintColorDark,
    card: PULSE.card,
    teal: PULSE.teal,
    red: PULSE.red,
    cardBorder: PULSE.cardBorder,
    textMuted: PULSE.textMuted,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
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
