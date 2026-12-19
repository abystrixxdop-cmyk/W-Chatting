export interface ScreenshotSlot {
  id: 'conversations' | 'messaging' | 'calls' | 'settings';
  slotNumber: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export interface ReleaseConfig {
  appName: string;
  tagline: string;
  apkDownloadUrl: string;
  apkFileName: string;
  appVersion: string;
  apkFileSize: string;
  releaseDate: string;
  minAndroid: string;
  sha256Checksum: string;
  screenshots: ScreenshotSlot[];
}

const OFFICIAL_APK_URL =
  'https://github.com/abystrixxdop-cmyk/W-Chatting/releases/download/1.0.2/W.Chatting.apk';
const OFFICIAL_SHA256 =
  '692aa3c3efaf8f3bcde70d8ef5385d7f99e46c3d3a40b1ce061a422a0ae1c17a';

const rawReleaseDate = (import.meta.env.VITE_RELEASE_DATE ?? '').trim() || 'December 2026';
const rawMinAndroid = (import.meta.env.VITE_MIN_ANDROID ?? '').trim() || 'Android 8.0+';

export const RELEASE_CONFIG: ReleaseConfig = {
  appName: 'W Chatting',
  tagline: 'Fast, private messaging built natively for Android.',
  apkDownloadUrl: OFFICIAL_APK_URL,
  apkFileName: 'W-Chatting.apk',
  appVersion: '1.0.2',
  apkFileSize: '69.0 MB',
  releaseDate: rawReleaseDate,
  minAndroid: rawMinAndroid,
  sha256Checksum: OFFICIAL_SHA256,
  screenshots: [
    {
      id: 'conversations',
      slotNumber: '01',
      title: 'Chats & Groups',
      description: 'Clean dark inbox with instant thread search, unread counters, and group switching.',
    },
    {
      id: 'messaging',
      slotNumber: '02',
      title: 'Direct Messaging',
      description: 'High-contrast conversation bubbles with delivery receipts and quick media replies.',
    },
    {
      id: 'calls',
      slotNumber: '03',
      title: 'Voice & Video Calls',
      description: 'Integrated peer-to-peer calling controls and organized recent call logs.',
    },
    {
      id: 'settings',
      slotNumber: '04',
      title: 'Profile & Security',
      description: 'Manage Dark Mode, notifications, privacy preferences, and biometric lock.',
    },
  ],
};

export const isApkDownloadConfigured = Boolean(RELEASE_CONFIG.apkDownloadUrl);
