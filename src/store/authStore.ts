import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, ReminderSettings, DayOfWeek } from '../types';

const KEYS = {
  user: '@silent_moon_user',
  onboarding: '@silent_moon_onboarding',
  topics: '@silent_moon_topics',
  reminder: '@silent_moon_reminder',
};

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  selectedTopics: string[];
  reminderSettings: ReminderSettings;
  isLoading: boolean;

  signIn: (email: string, _password: string) => Promise<void>;
  signUp: (name: string, email: string, _password: string) => Promise<void>;
  signOut: () => Promise<void>;
  setSelectedTopics: (topics: string[]) => Promise<void>;
  setReminderSettings: (settings: ReminderSettings) => Promise<void>;
  completeOnboarding: () => Promise<void>;
  loadPersistedState: () => Promise<void>;
}

const defaultReminder: ReminderSettings = {
  enabled: false,
  time: '08:00',
  days: ['mon', 'tue', 'wed', 'thu', 'fri'] as DayOfWeek[],
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  hasCompletedOnboarding: false,
  selectedTopics: [],
  reminderSettings: defaultReminder,
  isLoading: true,

  signIn: async (email: string, _password: string) => {
    const user: User = {
      id: '1',
      name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
      email,
      joinedAt: new Date().toISOString(),
    };
    await AsyncStorage.setItem(KEYS.user, JSON.stringify(user));
    set({ user, isAuthenticated: true });
  },

  signUp: async (name: string, email: string, _password: string) => {
    const user: User = {
      id: Date.now().toString(),
      name,
      email,
      joinedAt: new Date().toISOString(),
    };
    await AsyncStorage.setItem(KEYS.user, JSON.stringify(user));
    set({ user, isAuthenticated: true, hasCompletedOnboarding: false });
  },

  signOut: async () => {
    await Promise.all([
      AsyncStorage.removeItem(KEYS.user),
      AsyncStorage.removeItem(KEYS.onboarding),
      AsyncStorage.removeItem(KEYS.topics),
      AsyncStorage.removeItem(KEYS.reminder),
    ]);
    set({
      user: null,
      isAuthenticated: false,
      hasCompletedOnboarding: false,
      selectedTopics: [],
      reminderSettings: defaultReminder,
    });
  },

  setSelectedTopics: async (topics: string[]) => {
    await AsyncStorage.setItem(KEYS.topics, JSON.stringify(topics));
    set({ selectedTopics: topics });
  },

  setReminderSettings: async (settings: ReminderSettings) => {
    await AsyncStorage.setItem(KEYS.reminder, JSON.stringify(settings));
    set({ reminderSettings: settings });
  },

  completeOnboarding: async () => {
    await AsyncStorage.setItem(KEYS.onboarding, 'true');
    set({ hasCompletedOnboarding: true });
  },

  loadPersistedState: async () => {
    try {
      const [userRaw, onboardingRaw, topicsRaw, reminderRaw] = await Promise.all([
        AsyncStorage.getItem(KEYS.user),
        AsyncStorage.getItem(KEYS.onboarding),
        AsyncStorage.getItem(KEYS.topics),
        AsyncStorage.getItem(KEYS.reminder),
      ]);

      const user = userRaw ? (JSON.parse(userRaw) as User) : null;
      const hasCompletedOnboarding = onboardingRaw === 'true';
      const selectedTopics = topicsRaw ? (JSON.parse(topicsRaw) as string[]) : [];
      const reminderSettings = reminderRaw
        ? (JSON.parse(reminderRaw) as ReminderSettings)
        : defaultReminder;

      set({
        user,
        isAuthenticated: !!user,
        hasCompletedOnboarding,
        selectedTopics,
        reminderSettings,
        isLoading: false,
      });
    } catch {
      set({ isLoading: false });
    }
  },
}));
