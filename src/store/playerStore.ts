import { create } from 'zustand';
import { Audio, AVPlaybackStatus } from 'expo-av';
import { ContentItem, NarratorType } from '../types';

interface PlayerStore {
  currentItem: ContentItem | null;
  sound: Audio.Sound | null;
  isPlaying: boolean;
  isLoading: boolean;
  position: number;
  duration: number;
  narrator: NarratorType;

  loadAndPlay: (item: ContentItem) => Promise<void>;
  togglePlayPause: () => Promise<void>;
  seekTo: (seconds: number) => Promise<void>;
  skip: (seconds: number) => Promise<void>;
  setNarrator: (narrator: NarratorType) => void;
  stop: () => Promise<void>;
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  currentItem: null,
  sound: null,
  isPlaying: false,
  isLoading: false,
  position: 0,
  duration: 0,
  narrator: 'female',

  loadAndPlay: async (item: ContentItem) => {
    const { sound: existingSound, currentItem } = get();

    if (existingSound && currentItem?.id === item.id) {
      await get().togglePlayPause();
      return;
    }

    if (existingSound) {
      await existingSound.unloadAsync();
    }

    set({ isLoading: true, currentItem: item, position: 0, duration: item.duration });

    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: true,
        playsInSilentModeIOS: true,
      });

      const { sound } = await Audio.Sound.createAsync(
        { uri: item.audioUrl },
        { shouldPlay: true },
        (status: AVPlaybackStatus) => {
          if (status.isLoaded) {
            set({
              isPlaying: status.isPlaying,
              position: Math.floor((status.positionMillis ?? 0) / 1000),
              duration: Math.floor((status.durationMillis ?? item.duration * 1000) / 1000),
            });
          }
        }
      );

      set({ sound, isPlaying: true, isLoading: false });
    } catch {
      set({ isLoading: false, isPlaying: false });
    }
  },

  togglePlayPause: async () => {
    const { sound, isPlaying } = get();
    if (!sound) return;
    if (isPlaying) {
      await sound.pauseAsync();
    } else {
      await sound.playAsync();
    }
    set({ isPlaying: !isPlaying });
  },

  seekTo: async (seconds: number) => {
    const { sound } = get();
    if (!sound) return;
    await sound.setPositionAsync(seconds * 1000);
    set({ position: seconds });
  },

  skip: async (seconds: number) => {
    const { sound, position, duration } = get();
    if (!sound) return;
    const newPos = Math.max(0, Math.min(position + seconds, duration));
    await sound.setPositionAsync(newPos * 1000);
    set({ position: newPos });
  },

  setNarrator: (narrator: NarratorType) => set({ narrator }),

  stop: async () => {
    const { sound } = get();
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
    }
    set({ sound: null, isPlaying: false, currentItem: null, position: 0, duration: 0 });
  },
}));
