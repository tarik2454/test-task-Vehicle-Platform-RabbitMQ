import type { ReactNode } from 'react';

import styles from './Panel.module.scss';

type TPanelProps = {
  title: string;
  titleId: string;
  children: ReactNode;
};

export function Panel({ title, titleId, children }: TPanelProps) {
  return (
    <section className={styles.panel} aria-labelledby={titleId}>
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      {children}
    </section>
  );
}
