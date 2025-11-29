/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

// WhatsApp-inspired colors
const whatsappGreen = '#25D366'; // WhatsApp green
const whatsappDarkGreen = '#128C7E'; // Darker green for headers
const whatsappLightGreen = '#DCF8C6'; // Light green for message bubbles
const whatsappBackground = '#F0F2F5'; // Light gray background
const whatsappDarkBackground = '#0B141A'; // Dark background

export const Colors = {
  light: {
    text: '#11181C',
    background: whatsappBackground,
    tint: whatsappGreen,
    icon: '#667781',
    tabIconDefault: '#667781',
    tabIconSelected: whatsappGreen,
    accent: whatsappDarkGreen,
    headerBg: whatsappDarkGreen,
    messageBubble: whatsappLightGreen,
  },
  dark: {
    text: '#E9EDEF',
    background: whatsappDarkBackground,
    tint: whatsappGreen,
    icon: '#8696A0',
    tabIconDefault: '#8696A0',
    tabIconSelected: whatsappGreen,
    accent: whatsappDarkGreen,
    headerBg: '#202C33',
    messageBubble: '#202C33',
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
