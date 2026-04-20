export type ContentCategory = 'meditation' | 'sleep' | 'music';
export type NarratorType = 'male' | 'female';
export type DayOfWeek = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  joinedAt: string;
}

export interface Topic {
  id: string;
  label: string;
  icon: string;
  backgroundColor: string;
  textColor: string;
}

export interface ReminderSettings {
  enabled: boolean;
  time: string; // HH:MM
  days: DayOfWeek[];
}

export interface ContentItem {
  id: string;
  title: string;
  subtitle: string;
  category: ContentCategory;
  tags: string[];
  duration: number; // seconds
  description: string;
  imageColor: string; // placeholder background color
  imageEmoji: string; // emoji for placeholder
  audioUrl: string;
  narrator?: NarratorType;
  isFeatured?: boolean;
  relatedIds?: string[];
}

export interface Session {
  id: string;
  title: string;
  duration: number; // seconds
  audioUrl: string;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  category: ContentCategory;
  description: string;
  imageColor: string;
  imageEmoji: string;
  sessions: Session[];
  tags: string[];
  relatedIds?: string[];
}

export interface PlayerState {
  currentItem: ContentItem | null;
  isPlaying: boolean;
  position: number; // seconds
  duration: number; // seconds
  narrator: NarratorType;
}

export interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  selectedTopics: string[];
  reminderSettings: ReminderSettings;
  favoriteIds: string[];
  downloadedIds: string[];
}
