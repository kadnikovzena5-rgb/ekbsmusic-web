import { create } from 'zustand';
import { Track } from './types';

interface AppStore {
  currentTrack: Track | null;
  queue: Track[];
  isPlaying: boolean;
  setCurrentTrack: (track: Track) => void;
  setQueue: (tracks: Track[]) => void;
  togglePlay: () => void;
  playNext: () => void;
}

export const useStore = create<AppStore>((set, get) => ({
  currentTrack: null,
  queue: [],
  isPlaying: false,
  setCurrentTrack: (track) => set({ currentTrack: track, isPlaying: true }),
  setQueue: (tracks) => set({ queue: tracks }),
  togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
  playNext: () => {
    const { queue, currentTrack } = get();
    const idx = queue.findIndex(t => t.id === currentTrack?.id);
    if (idx < queue.length - 1) set({ currentTrack: queue[idx + 1], isPlaying: true });
  },
}));