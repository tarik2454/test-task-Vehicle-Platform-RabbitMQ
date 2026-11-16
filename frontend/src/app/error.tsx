'use client';

import styles from './error.module.scss';

type TErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ reset }: TErrorPageProps) {
  return (
    <main lang="en" className={styles.page}>
      <section className={styles.card}>
        <p className={styles.eyebrow}>Application Error</p>
        <h1 className={styles.title}>Something went wrong</h1>
        <p className={styles.message}>
          The page could not be displayed. Please try again.
        </p>
        <button type="button" onClick={reset} className={styles.button}>
          Try again
        </button>
      </section>
    </main>
  );
}
