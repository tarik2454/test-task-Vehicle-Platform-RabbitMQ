import styles from './PageHeading.module.scss';

type TPageHeadingProps = {
  title: string;
  description: string;
};

export function PageHeading({ title, description }: TPageHeadingProps) {
  return (
    <div className={styles.header}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.description}>{description}</p>
    </div>
  );
}
