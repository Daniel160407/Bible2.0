import { useEffect, useState } from 'react';

const readStored = (key, initial) => {
  const fallback = typeof initial === 'function' ? initial() : initial;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw == null) return fallback;
    const parsed = JSON.parse(raw);
    if (fallback && typeof fallback === 'object' && !Array.isArray(fallback)) {
      return { ...fallback, ...parsed };
    }
    return parsed;
  } catch {
    return fallback;
  }
};

export const usePersistentState = (key, initial) => {
  const [value, setValue] = useState(() => readStored(key, initial));

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      return;
    }
  }, [key, value]);

  return [value, setValue];
};
