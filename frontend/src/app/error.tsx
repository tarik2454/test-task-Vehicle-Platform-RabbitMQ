'use client';

import Link from 'next/link';

import { ROUTES } from '@/src/constants';

import styles from './error.module.scss';

type TErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ reset }: TErrorPageProps) {
  return (
    <main lang="en" className={styles.page}>
      <section className={styles.card}>
        <h1 className={styles.title}>Something went wrong</h1>
        <p className={styles.message}>
          The page could not be displayed. Please try again.
        </p>
        <div className={styles.actions}>
          <button type="button" onClick={reset} className={styles.button}>
            Try again
          </button>
          <Link href={ROUTES.HOME} className={styles.homeLink}>
            Go to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
