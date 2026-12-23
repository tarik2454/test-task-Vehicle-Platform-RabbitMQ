'use client';

import { useEffect } from 'react';

import {
  DEFAULT_THEME,
  getSelectedTheme,
  THEME_STORAGE_KEY,
} from '@/src/constants';

import styles from './global-error.module.scss';

import '../styles/globals.scss';

export default function GlobalError({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    let storedTheme: string | null = null;

    try {
      storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      // Fall back to the default theme when browser storage is unavailable.
    }

    document.documentElement.dataset.theme = getSelectedTheme(
      window.location.search,
      storedTheme
    );
  }, []);

  return (
    <html lang="en" data-theme={DEFAULT_THEME} suppressHydrationWarning>
      <body className={styles.page}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>Application Error</p>
          <h2 className={styles.title}>Something went wrong</h2>
          <p className={styles.message}>
            We encountered an unexpected application error.
          </p>
          <button type="button" onClick={reset} className={styles.button}>
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
