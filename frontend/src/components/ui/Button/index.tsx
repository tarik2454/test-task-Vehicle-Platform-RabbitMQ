'use client';

import type { ComponentPropsWithoutRef } from 'react';

import clsx from 'clsx';

import styles from './Button.module.scss';

type TButtonVariant = 'primary' | 'secondary' | 'danger';

type TButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: TButtonVariant;
};

export function Button({
  className,
  variant = 'primary',
  ...props
}: TButtonProps) {
  return (
    <button
      className={clsx(styles.button, styles[variant], className)}
      {...props}
    />
  );
}
