/**
 * Style direction: 夜航書頁 — progress is a quiet navigation-lamp signal,
 * never a blocking dialog. Keep the persistence layer replaceable so Supabase
 * can be added later without changing reader components.
 */

import { useCallback, useEffect, useState } from "react";

export type StoredProgress = {
  chapterSlug: string;
  ratio: number;
  updatedAt: string;
};

const storageKey = (novelSlug: string) => `night-voyage-progress:${novelSlug}`;

export function useReadingProgress(novelSlug: string) {
  const [progress, setProgress] = useState<StoredProgress | null>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey(novelSlug));
      if (stored) setProgress(JSON.parse(stored) as StoredProgress);
    } catch {
      setProgress(null);
    }
  }, [novelSlug]);

  const saveProgress = useCallback(
    (chapterSlug: string, ratio: number) => {
      const next: StoredProgress = {
        chapterSlug,
        ratio: Math.min(1, Math.max(0, ratio)),
        updatedAt: new Date().toISOString(),
      };
      setProgress(next);
      try {
        window.localStorage.setItem(storageKey(novelSlug), JSON.stringify(next));
      } catch {
        // Private browsing and storage-disabled modes should not interrupt reading.
      }
    },
    [novelSlug],
  );

  return { progress, saveProgress };
}
