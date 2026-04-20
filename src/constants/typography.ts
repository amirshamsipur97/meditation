import { Platform } from 'react-native';

const fontFamily = Platform.select({
  ios: {
    light: 'HelveticaNeue-Light',
    regular: 'HelveticaNeue',
    medium: 'HelveticaNeue-Medium',
    bold: 'HelveticaNeue-Bold',
  },
  android: {
    light: 'sans-serif-light',
    regular: 'sans-serif',
    medium: 'sans-serif-medium',
    bold: 'sans-serif-bold',
  },
  default: {
    light: undefined,
    regular: undefined,
    medium: undefined,
    bold: undefined,
  },
});

export const Typography = {
  h1: {
    fontSize: 32,
    fontFamily: fontFamily?.bold,
    fontWeight: '700' as const,
    letterSpacing: 0.3,
  },
  h2: {
    fontSize: 28,
    fontFamily: fontFamily?.bold,
    fontWeight: '700' as const,
    letterSpacing: 0.2,
  },
  h3: {
    fontSize: 22,
    fontFamily: fontFamily?.bold,
    fontWeight: '700' as const,
  },
  h4: {
    fontSize: 18,
    fontFamily: fontFamily?.medium,
    fontWeight: '600' as const,
  },
  body: {
    fontSize: 16,
    fontFamily: fontFamily?.regular,
    fontWeight: '400' as const,
    lineHeight: 26,
  },
  bodySmall: {
    fontSize: 14,
    fontFamily: fontFamily?.regular,
    fontWeight: '400' as const,
    lineHeight: 22,
  },
  label: {
    fontSize: 14,
    fontFamily: fontFamily?.medium,
    fontWeight: '500' as const,
    letterSpacing: 0.7,
    textTransform: 'uppercase' as const,
  },
  caption: {
    fontSize: 12,
    fontFamily: fontFamily?.regular,
    fontWeight: '400' as const,
    letterSpacing: 0.3,
  },
} as const;
