import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  favorites: '@silent_moon_favorites',
  downloads: '@silent_moon_downloads',
};

interface ContentState {
  favoriteIds: string[];
  downloadedIds: string[];

  toggleFavorite: (id: string) => Promise<void>;
  toggleDownload: (id: string) => Promise<void>;
  isFavorite: (id: string) => boolean;
  isDownloaded: (id: string) => boolean;
  loadPersistedState: () => Promise<void>;
}

export const useContentStore = create<ContentState>((set, get) => ({
  favoriteIds: [],
  downloadedIds: [],

  toggleFavorite: async (id: string) => {
    const current = get().favoriteIds;
    const updated = current.includes(id) ? current.filter((i) => i !== id) : [...current, id];
    await AsyncStorage.setItem(KEYS.favorites, JSON.stringify(updated));
    set({ favoriteIds: updated });
  },

  toggleDownload: async (id: string) => {
    const current = get().downloadedIds;
    const updated = current.includes(id) ? current.filter((i) => i !== id) : [...current, id];
    await AsyncStorage.setItem(KEYS.downloads, JSON.stringify(updated));
    set({ downloadedIds: updated });
  },

  isFavorite: (id: string) => get().favoriteIds.includes(id),
  isDownloaded: (id: string) => get().downloadedIds.includes(id),

  loadPersistedState: async () => {
    try {
      const [favRaw, dlRaw] = await Promise.all([
        AsyncStorage.getItem(KEYS.favorites),
        AsyncStorage.getItem(KEYS.downloads),
      ]);
      const favoriteIds = favRaw ? (JSON.parse(favRaw) as string[]) : [];
      const downloadedIds = dlRaw ? (JSON.parse(dlRaw) as string[]) : [];
      set({ favoriteIds, downloadedIds });
    } catch {
      // keep defaults
    }
  },
}));
