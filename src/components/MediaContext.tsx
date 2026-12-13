"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { MediaConfig } from "@/lib/mediaStore";

interface MediaContextValue {
  media: MediaConfig;
  loading: boolean;
  refreshMedia: () => Promise<void>;
  setMedia: (next: MediaConfig) => void;
}

const EMPTY_MEDIA: MediaConfig = {
  logoUrl: null,
  woodImages: {},
  gallery: [],
  banner: {
    imageUrl: null,
    placement: "right",
    blur: 2,
    opacity: 75,
    fadeStrength: 65,
  },
  hero: {
    imageUrl: null,
    placement: "right",
    blur: 2,
    opacity: 55,
    fadeStrength: 70,
  },
};

const MediaContext = createContext<MediaContextValue>({
  media: EMPTY_MEDIA,
  loading: true,
  refreshMedia: async () => {},
  setMedia: () => {},
});

export function MediaProvider({ children }: { children: React.ReactNode }) {
  const [media, setMedia] = useState<MediaConfig>(EMPTY_MEDIA);
  const [loading, setLoading] = useState(true);

  const refreshMedia = useCallback(async () => {
    try {
      const res = await fetch("/api/media", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as MediaConfig;
        setMedia(data);
      }
    } catch {
      // Fallback to empty media
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshMedia();
  }, [refreshMedia]);

  return (
    <MediaContext.Provider value={{ media, loading, refreshMedia, setMedia }}>
      {children}
    </MediaContext.Provider>
  );
}

export function useMedia() {
  return useContext(MediaContext);
}
